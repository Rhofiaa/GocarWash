const axios = require('axios');

async function testPaymentStatusEndpoint() {
  const token = 'your-test-token'; // Replace dengan token actual
  const reservationId = 1; // Replace dengan reservation ID yang ada

  try {
    console.log('Testing /api/payments/status/reservation/:reservation_id\n');

    const response = await axios.get(
      `http://localhost:3000/api/payments/status/reservation/${reservationId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log('✓ Response received:');
    console.log(JSON.stringify(response.data, null, 2));

    // Test all payment status types
    console.log('\n✓ Payment status field values:');
    console.log(`  - payment_status: ${response.data.payment_status}`);
    console.log(`  - status: ${response.data.status}`);
    console.log(`  - transaction_id: ${response.data.transaction_id || 'null'}`);
    console.log(`  - payment_method: ${response.data.payment_method || 'null'}`);
    console.log(`  - has_payment_record: ${response.data.has_payment_record}`);

  } catch (error) {
    console.error('✗ Error:', error.response?.data || error.message);
    process.exit(1);
  }
}

testPaymentStatusEndpoint();
