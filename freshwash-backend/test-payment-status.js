const axios = require('axios');
const jwt = require('jsonwebtoken');
const db = require('./config/db');

(async () => {
  try {
    console.log('\n=== TEST PAYMENT STATUS UPDATE FLOW ===\n');

    // Create test token
    const token = jwt.sign({ id: 1 }, 'freshwash_secret_key_2024_secure', { expiresIn: '1h' });
    
    // Test 1: Check if checkPaymentStatusByReservation works
    console.log('TEST 1: Fetch payment status by reservation ID (19)');
    try {
      const statusRes = await axios.get('http://localhost:3000/api/payments/status/reservation/19', {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('✓ API endpoint works');
      console.log('  Response:', JSON.stringify(statusRes.data, null, 2));
    } catch (err) {
      console.error('✗ Error:', err.response?.data || err.message);
    }

    // Test 2: Check payment table directly
    console.log('\nTEST 2: Check payments table for order code');
    const [payments] = await db.execute(
      `SELECT order_id, status, provider_transaction_id, paid_at 
       FROM payments 
       WHERE order_id = 'FW-20251119-1117-19' 
       ORDER BY created_at DESC LIMIT 1`
    );
    
    if (payments.length > 0) {
      const payment = payments[0];
      console.log('✓ Payment record found');
      console.log('  Payment Status:', payment.status);
      console.log('  Transaction ID:', payment.provider_transaction_id || 'NOT SET');
      console.log('  Paid At:', payment.paid_at || 'NOT SET');
    } else {
      console.log('✗ No payment record found');
    }

    // Test 3: Check orders table
    console.log('\nTEST 3: Check orders table for order status');
    const [orders] = await db.execute(
      `SELECT order_id, order_code, status, payment_status 
       FROM orders 
       WHERE order_id = 19`
    );
    
    if (orders.length > 0) {
      const order = orders[0];
      console.log('✓ Order found');
      console.log('  Order Status:', order.status);
      console.log('  Payment Status:', order.payment_status);
    } else {
      console.log('✗ Order not found');
    }

    // Test 4: Check notification URL in env
    console.log('\nTEST 4: Check environment configuration');
    console.log('  NOTIFICATION_URL:', process.env.NOTIFICATION_URL || 'NOT SET');
    console.log('  BASE_URL:', process.env.BASE_URL || 'NOT SET');

    console.log('\n✅ All checks completed\n');

  } catch (error) {
    console.error('Error:', error.message);
  }
  process.exit(0);
})();
