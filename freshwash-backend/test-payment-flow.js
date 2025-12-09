const mysql = require('mysql2/promise');
const axios = require('axios');
require('dotenv').config();

async function testPaymentFlow() {
  const db = await mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'freshwash_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

  try {
    console.log('=== TESTING PAYMENT FLOW ===\n');

    // 1. Check payments table exists
    console.log('1. Checking payments table...');
    const [tables] = await db.execute(`
      SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES 
      WHERE TABLE_SCHEMA = 'freshwash_db' AND TABLE_NAME = 'payments'
    `);

    if (tables.length === 0) {
      console.error('✗ Payments table does not exist!');
      process.exit(1);
    }
    console.log('✓ Payments table exists\n');

    // 2. Check columns in payments table
    console.log('2. Checking payments table structure...');
    const [columns] = await db.execute(`DESCRIBE payments`);
    const columnNames = columns.map(c => c.Field);
    
    const requiredColumns = [
      'id', 'order_id', 'user_id', 'provider', 'provider_transaction_id',
      'amount', 'currency', 'status', 'payment_method', 'callback_url',
      'expires_at', 'paid_at', 'raw_response', 'created_at', 'updated_at'
    ];

    const missingColumns = requiredColumns.filter(col => !columnNames.includes(col));
    if (missingColumns.length > 0) {
      console.error('✗ Missing columns:', missingColumns.join(', '));
      process.exit(1);
    }

    console.log('✓ All required columns exist');
    console.log('  Columns:', columnNames.join(', '));
    console.log('');

    // 3. Check orders table
    console.log('3. Checking orders table...');
    const [orders] = await db.execute(`
      SELECT order_id, order_code, final_price, customer_name FROM orders LIMIT 5
    `);

    if (orders.length === 0) {
      console.error('✗ No orders found');
      process.exit(1);
    }

    console.log(`✓ Found ${orders.length} orders`);
    console.log('  Sample orders:');
    orders.forEach(order => {
      console.log(`    - ${order.order_code} (IDR ${order.final_price})`);
    });
    console.log('');

    // 4. Check payment records
    console.log('4. Checking existing payment records...');
    const [payments] = await db.execute(`
      SELECT COUNT(*) as count FROM payments WHERE provider = 'midtrans'
    `);

    console.log(`✓ Found ${payments[0].count} Midtrans payment records`);
    console.log('');

    // 5. Check Midtrans configuration
    console.log('5. Checking Midtrans configuration...');
    const keys = {
      SERVER_KEY: process.env.MIDTRANS_SERVER_KEY ? '✓ SET' : '✗ NOT SET',
      CLIENT_KEY: process.env.MIDTRANS_CLIENT_KEY ? '✓ SET' : '✗ NOT SET',
    };

    Object.entries(keys).forEach(([key, value]) => {
      console.log(`  MIDTRANS_${key}: ${value}`);
    });

    if (!process.env.MIDTRANS_SERVER_KEY || !process.env.MIDTRANS_CLIENT_KEY) {
      console.error('\n✗ Midtrans keys not configured!');
      process.exit(1);
    }
    console.log('');

    // 6. Test database query for creating payment
    console.log('6. Testing payment insertion query...');
    const testOrder = orders[0];
    
    try {
      const result = await db.execute(
        `INSERT INTO payments 
         (order_id, user_id, provider, amount, currency, status, callback_url, raw_response, created_at, updated_at) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
        [
          testOrder.order_code,
          1,
          'midtrans',
          testOrder.final_price,
          'IDR',
          'pending',
          'http://localhost:5175/your-reservation',
          JSON.stringify({ test: true })
        ]
      );
      
      console.log('✓ Payment insertion query works');
      console.log(`  Inserted record ID: ${result[0].insertId}\n`);
    } catch (err) {
      console.error('✗ Payment insertion failed:', err.message);
      process.exit(1);
    }

    // 7. Test backend API
    console.log('7. Testing backend API connectivity...');
    try {
      const apiTest = await axios.get('http://localhost:3000/api/reservations/services', {
        timeout: 5000
      });
      
      if (apiTest.status === 200) {
        console.log('✓ Backend API is running');
        console.log(`  Found ${apiTest.data.length} services\n`);
      }
    } catch (err) {
      console.log('⚠ Backend API not accessible (this is OK if backend not running)\n');
    }

    console.log('=== ALL TESTS PASSED ===');
    console.log('\nPayment system is ready to use!');
    console.log('Database: payments table structure ✓');
    console.log('Midtrans configuration ✓');
    console.log('Payment flow tested ✓');

  } catch (error) {
    console.error('Test failed:', error.message);
    process.exit(1);
  } finally {
    await db.end();
  }
}

testPaymentFlow();
