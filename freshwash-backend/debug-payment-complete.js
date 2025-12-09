const axios = require('axios');
const jwt = require('jsonwebtoken');
const db = require('./config/db');

(async () => {
  try {
    console.log('\n=== COMPREHENSIVE PAYMENT DEBUG ===\n');

    // Step 1: Check order data
    console.log('STEP 1: Check order data');
    const [orderData] = await db.execute('SELECT order_id, order_code, customer_name, final_price FROM orders WHERE order_id = 19');
    if (orderData.length === 0) {
      console.error('✗ Order 19 not found');
      process.exit(1);
    }
    const order = orderData[0];
    console.log('✓ Order found:', {
      order_id: order.order_id,
      order_code: order.order_code,
      customer_name: order.customer_name,
      final_price: order.final_price
    });

    // Step 2: Check Midtrans env variables
    console.log('\nSTEP 2: Check Midtrans configuration');
    const serverKey = process.env.MIDTRANS_SERVER_KEY;
    const clientKey = process.env.MIDTRANS_CLIENT_KEY;
    console.log('Server Key:', serverKey ? '✓ SET' : '✗ NOT SET');
    console.log('Client Key:', clientKey ? '✓ SET' : '✗ NOT SET');
    
    if (!serverKey || !clientKey) {
      console.error('✗ Midtrans keys not configured');
      process.exit(1);
    }

    // Step 3: Test Midtrans connection
    console.log('\nSTEP 3: Test Midtrans SDK');
    const midtransClient = require('midtrans-client');
    const snap = new midtransClient.Snap({
      isProduction: false,
      serverKey: serverKey,
      clientKey: clientKey,
    });
    console.log('✓ Midtrans Snap initialized');

    // Step 4: Create test transaction
    console.log('\nSTEP 4: Create Midtrans transaction');
    const parameter = {
      transaction_details: {
        order_id: order.order_code,
        gross_amount: parseInt(order.final_price),
      },
      customer_details: {
        first_name: order.customer_name,
        email: 'test@example.com',
        phone: '08123456789',
      },
      item_details: [
        {
          id: order.order_id,
          price: parseInt(order.final_price),
          quantity: 1,
          name: `Test Transaction - ${order.order_code}`,
        },
      ],
    };

    console.log('Transaction parameter:', JSON.stringify(parameter, null, 2));
    
    const transaction = await snap.createTransaction(parameter);
    console.log('✓ Transaction created!');
    console.log('Token:', transaction.token ? 'YES' : 'NO');
    console.log('Redirect URL:', transaction.redirect_url ? 'YES' : 'NO');

    // Step 5: Test API endpoint
    console.log('\nSTEP 5: Test API endpoint');
    const token = jwt.sign({ id: 1 }, 'freshwash_secret_key_2024_secure', { expiresIn: '1h' });
    const apiResponse = await axios.post('http://localhost:3000/api/payments/create-token', {
      order_id: 19,
      order_code: 'FW-20251119-1117-19',
      callback_url: 'http://localhost:5173/your-reservation'
    }, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✓ API endpoint works!');
    console.log('Response:', {
      token: apiResponse.data.token ? 'YES' : 'NO',
      redirect_url: apiResponse.data.redirect_url ? 'YES' : 'NO'
    });

    console.log('\n✓✓✓ ALL TESTS PASSED ✓✓✓\n');

  } catch (error) {
    console.error('\n✗ ERROR:');
    if (error.response?.data) {
      console.error('API Response:', error.response.data);
    } else if (error.message) {
      console.error('Error Message:', error.message);
    } else {
      console.error('Full Error:', error);
    }
    console.log('\n');
  }
  process.exit(0);
})();
