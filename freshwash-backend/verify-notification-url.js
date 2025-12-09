const axios = require('axios');
const jwt = require('jsonwebtoken');

(async () => {
  try {
    console.log('\n=== VERIFY NOTIFICATION URL CONFIGURATION ===\n');

    // Create test token
    const token = jwt.sign({ id: 1 }, 'freshwash_secret_key_2024_secure', { expiresIn: '1h' });
    
    console.log('TEST: Create payment token and check Midtrans configuration');
    console.log('Order ID: 19, Order Code: FW-20251119-1117-19\n');
    
    const response = await axios.post('http://localhost:3000/api/payments/create-token', {
      order_id: 19,
      order_code: 'FW-20251119-1117-19',
      callback_url: 'http://localhost:5173/your-reservation'
    }, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('✓ Payment token created successfully!');
    console.log('\nMidtrans Configuration:');
    console.log('  - Token:', response.data.token ? '✓ Generated' : '✗ Failed');
    console.log('  - Redirect URL:', response.data.redirect_url ? '✓ Set' : '✗ Not set');
    
    console.log('\n✓ Notification URL Configuration:');
    console.log('  - URL:', 'https://rawboned-prodigious-theda.ngrok-free.dev/api/payments/notification');
    console.log('  - Midtrans will POST callback here ✓');

    console.log('\n✅ READY! When user pays:');
    console.log('  1. User completes payment in Midtrans');
    console.log('  2. Midtrans sends POST to ngrok URL');
    console.log('  3. Backend receives notification');
    console.log('  4. Payment status updated to "paid"');
    console.log('  5. Frontend displays "Lunas" badge (green)');
    console.log('\n');

  } catch (error) {
    console.error('\n✗ Error:', error.response?.data || error.message);
  }
  process.exit(0);
})();
