/**
 * Script untuk verify dan update payment status secara manual
 * Gunakan ini jika Midtrans callback tidak diterima
 */

const mysql = require('mysql2/promise');
const midtransClient = require('midtrans-client');
const dotenv = require('dotenv');

dotenv.config();

async function verifyAndUpdatePayment() {
  let connection;
  
  try {
    // Connect ke database
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
    });

    console.log('✅ Connected to database\n');

    // Cari semua payment yang masih pending
    const [pendingPayments] = await connection.query(
      `SELECT * FROM payments WHERE status = 'pending' ORDER BY created_at DESC`
    );

    console.log(`📋 Found ${pendingPayments.length} pending payments\n`);

    if (pendingPayments.length === 0) {
      console.log('✅ No pending payments found');
      await connection.end();
      process.exit(0);
    }

    // Initialize Midtrans Snap
    const snap = new midtransClient.Snap({
      isProduction: false,
      serverKey: process.env.MIDTRANS_SERVER_KEY,
      clientKey: process.env.MIDTRANS_CLIENT_KEY,
    });

    console.log('✅ Midtrans Snap initialized\n');
    console.log('='.repeat(80));

    // Check status setiap pending payment
    for (const payment of pendingPayments) {
      try {
        console.log(`\n📍 Checking payment: ${payment.id}`);
        console.log(`   Order ID: ${payment.order_id}`);
        console.log(`   Amount: Rp${payment.amount}`);
        console.log(`   Current status: ${payment.status}`);

        // Query ke Midtrans
        const transactionStatus = await snap.transaction.status(payment.order_id);

        console.log(`\n   🔍 Midtrans response:`);
        console.log(`      - Transaction ID: ${transactionStatus.transaction_id}`);
        console.log(`      - Status: ${transactionStatus.transaction_status}`);
        console.log(`      - Payment Type: ${transactionStatus.payment_type || 'N/A'}`);

        // Jika settlement, update di database
        if (transactionStatus.transaction_status === 'settlement') {
          console.log(`\n   ✅ Status is SETTLEMENT - Updating database...`);

          // Update payments table
          await connection.query(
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

          // Update orders table
          await connection.query(
            `UPDATE orders SET status = ?, payment_status = ? WHERE order_code = ?`,
            ['scheduled', 'paid', payment.order_id]
          );

          console.log(`   ✅ Database updated successfully!`);
        } else {
          console.log(`\n   ⏳ Status is ${transactionStatus.transaction_status} - Skipping update`);
        }

      } catch (error) {
        console.log(`\n   ❌ Error: ${error.message}`);
      }
    }

    console.log(`\n${'='.repeat(80)}`);
    console.log('\n✅ Verification complete!\n');

    await connection.end();
    process.exit(0);

  } catch (error) {
    console.error('❌ Error:', error.message);
    if (connection) await connection.end();
    process.exit(1);
  }
}

// Run verification
verifyAndUpdatePayment();
