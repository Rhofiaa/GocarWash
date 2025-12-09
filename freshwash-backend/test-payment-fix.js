const axios = require('axios');
const jwt = require('jsonwebtoken');

(async () => {
  try {
    // Create test token for user with id (ganti sesuai user_id dari order)
    const token = jwt.sign({ id: 1 }, 'freshwash_secret_key_2024_secure', { expiresIn: '1h' });
    
    console.log('Testing payment token creation...');
    
    // Test payment creation with order_id 19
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
    
    console.log('\n✓ Payment token created successfully!');
    console.log('Token received:', response.data.token ? 'YES' : 'NO');
    console.log('Redirect URL:', response.data.redirect_url ? 'YES' : 'NO');
    
    if (response.data.token) {
      console.log('\n✓✓✓ PAYMENT FLOW IS FIXED! ✓✓✓');
    }
  } catch (error) {
    console.error('\n✗ Error:', error.response?.data?.error || error.response?.data?.message || error.message);
  }
  process.exit(0);
})();
