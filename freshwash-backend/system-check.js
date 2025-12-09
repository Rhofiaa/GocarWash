const db = require('./config/db');
const dotenv = require('dotenv');

dotenv.config();

async function checkSystem() {
  console.log('=== SYSTEM DIAGNOSTIC ===\n');

  // 1. Check environment
  console.log('1. Environment Variables:');
  console.log('   MIDTRANS_SERVER_KEY:', process.env.MIDTRANS_SERVER_KEY ? '✓ SET' : '✗ NOT SET');
  console.log('   MIDTRANS_CLIENT_KEY:', process.env.MIDTRANS_CLIENT_KEY ? '✓ SET' : '✗ NOT SET');
  console.log('   DB_HOST:', process.env.DB_HOST);
  console.log('');

  try {
    // 2. Check DB connection
    console.log('2. Database Connection:');
    const [result] = await db.execute('SELECT COUNT(*) as count FROM orders');
    const count = result[0].count;
    console.log('   ✓ Connected');
    console.log('   Total orders:', count);
    console.log('');

    // 3. Get last order
    if (count > 0) {
      console.log('3. Last Orders:');
      const [orders] = await db.execute(`
        SELECT order_id, order_code, customer_name, final_price, status, payment_status, transaction_id 
        FROM orders 
        ORDER BY created_at DESC 
        LIMIT 3
      `);
      
      orders.forEach((order, i) => {
        console.log(`   Order ${i + 1}:`);
        console.log(`     ID: ${order.order_id}`);
        console.log(`     Code: ${order.order_code}`);
        console.log(`     Name: ${order.customer_name}`);
        console.log(`     Price: ${order.final_price}`);
        console.log(`     Status: ${order.status}`);
        console.log(`     Payment Status: ${order.payment_status}`);
        console.log(`     Transaction ID: ${order.transaction_id || 'NULL'}`);
        console.log('');
      });
    } else {
      console.log('   ⚠ No orders found in database');
    }

  } catch (error) {
    console.error('ERROR:', error.message);
  }

  process.exit(0);
}

checkSystem();
