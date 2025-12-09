/**
 * Check and update specific order 90
 */

const mysql = require('mysql2/promise');
const midtransClient = require('midtrans-client');
const dotenv = require('dotenv');

dotenv.config();

async function checkAndUpdateOrder90() {
  let connection;
  
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
    });

    console.log('\n✅ Connected to database\n');

    // Cari order 90
    const [orders] = await connection.query(
      'SELECT * FROM orders WHERE order_id = ?',
      [90]
    );

    if (orders.length === 0) {
      console.log('❌ Order 90 tidak ditemukan');
      await connection.end();
      process.exit(0);
    }

    const order = orders[0];
    console.log('📋 Order 90:', JSON.stringify(order, null, 2));
    console.log('\n');

    // Cari payment untuk order ini
    const [payments] = await connection.query(
      'SELECT * FROM payments WHERE order_id = ? ORDER BY created_at DESC',
      [order.order_code]
    );

    console.log(`Found ${payments.length} payment record(s):\n`);

    if (payments.length === 0) {
      console.log('❌ No payment record found for this order');
      await connection.end();
      process.exit(0);
    }

    for (const payment of payments) {
      console.log('Payment ID:', payment.id);
      console.log('Order Code:', payment.order_id);
      console.log('Status:', payment.status);
      console.log('Transaction ID:', payment.provider_transaction_id);
      console.log('Amount:', payment.amount);
      console.log('Created At:', payment.created_at);
      console.log('\n');

      // Jika pending, try to check status dari Midtrans
      if (payment.status === 'pending' && payment.order_id) {
        console.log('⏳ Status is PENDING - Checking with Midtrans API...\n');

        const snap = new midtransClient.Snap({
          isProduction: false,
          serverKey: process.env.MIDTRANS_SERVER_KEY,
          clientKey: process.env.MIDTRANS_CLIENT_KEY,
        });

        try {
          // Query dengan order_code (tanpa timestamp)
          const transactionStatus = await snap.transaction.status(payment.order_id);
          
          console.log('Midtrans response:', JSON.stringify(transactionStatus, null, 2));
          console.log('\n📊 Transaction Status:', transactionStatus.transaction_status);

          if (transactionStatus.transaction_status === 'settlement') {
            console.log('\n✅ Found SETTLEMENT status - Updating database...\n');

            const updatePayment = await connection.query(
              `UPDATE payments 
               SET provider_transaction_id = ?, status = ?, payment_method = ?, paid_at = NOW(), updated_at = NOW()
               WHERE id = ?`,
              [
                transactionStatus.transaction_id,
                'paid',
                transactionStatus.payment_type || null,
                payment.id
              ]
            );

            const updateOrder = await connection.query(
              `UPDATE orders SET status = ?, payment_status = ? WHERE order_code = ?`,
              ['scheduled', 'paid', payment.order_id]
            );

            console.log('✅ Payments table updated:', updatePayment[0].affectedRows, 'rows');
            console.log('✅ Orders table updated:', updateOrder[0].affectedRows, 'rows');
            console.log('\n🎉 Order 90 is now PAID!\n');
          } else {
            console.log(`\n⏳ Transaction status is "${transactionStatus.transaction_status}" - Not updating\n`);
          }
        } catch (err) {
          console.log('❌ Midtrans error:', err.message, '\n');
        }
      }
    }

    await connection.end();
    process.exit(0);

  } catch (error) {
    console.error('❌ Error:', error.message);
    if (connection) await connection.end();
    process.exit(1);
  }
}

checkAndUpdateOrder90();
