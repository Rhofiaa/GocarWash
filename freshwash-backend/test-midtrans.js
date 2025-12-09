const midtransClient = require('midtrans-client');
const dotenv = require('dotenv');

dotenv.config();

console.log('=== MIDTRANS CONFIGURATION TEST ===\n');

// Check environment variables
console.log('1. Environment Variables:');
console.log('   MIDTRANS_SERVER_KEY:', process.env.MIDTRANS_SERVER_KEY ? '✓ SET' : '✗ NOT SET');
console.log('   MIDTRANS_CLIENT_KEY:', process.env.MIDTRANS_CLIENT_KEY ? '✓ SET' : '✗ NOT SET');
console.log('');

// Test Snap initialization
console.log('2. Testing Snap Initialization:');
try {
  const snap = new midtransClient.Snap({
    isProduction: false,
    serverKey: process.env.MIDTRANS_SERVER_KEY,
    clientKey: process.env.MIDTRANS_CLIENT_KEY,
  });
  console.log('   ✓ Snap initialized successfully');

  // Test with sample transaction
  console.log('\n3. Testing Transaction Creation:');
  
  const parameter = {
    transaction_details: {
      order_id: 'TEST-' + Date.now(),
      gross_amount: 150000,
    },
    customer_details: {
      first_name: 'Test User',
      email: 'test@example.com',
      phone: '08123456789',
    },
    item_details: [
      {
        id: 1,
        price: 150000,
        quantity: 1,
        name: 'Test Service',
      },
    ],
  };

  console.log('   Request parameter:', JSON.stringify(parameter, null, 2));
  
  snap.createTransaction(parameter)
    .then((transaction) => {
      console.log('\n   ✓ Transaction created successfully!');
      console.log('   Token:', transaction.token ? '✓ Received' : '✗ NOT received');
      console.log('   Redirect URL:', transaction.redirect_url ? '✓ Received' : '✗ NOT received');
    })
    .catch((error) => {
      console.log('\n   ✗ Error creating transaction:');
      console.log('   Error type:', error.constructor.name);
      console.log('   Error message:', error.message);
      console.log('   Full error:', error);
    });

} catch (error) {
  console.log('   ✗ Error initializing Snap:');
  console.log('   Error:', error.message);
}
