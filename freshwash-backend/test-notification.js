const axios = require('axios');

/**
 * Test script untuk simulate Midtrans callback notification
 * Gunakan ini untuk test payment notification tanpa harus via Midtrans
 */

async function testNotification() {
  try {
    // Ganti dengan order_code yang sedang di-test
    // Format: FW-20251209-1112-89 (tanpa timestamp suffix)
    const orderCode = 'FW-20251209-1112-89';
    
    // Ganti dengan transaction ID yang valid
    // Bisa ambil dari Midtrans sandbox atau dummy ID
    const transactionId = 'test-transaction-' + Date.now();

    // Simulate Midtrans notification payload
    const notificationPayload = {
      transaction_time: new Date().toISOString(),
      transaction_status: 'settlement', // atau 'pending', 'deny', 'cancel', 'expire'
      transaction_id: transactionId,
      status_code: '200',
      order_id: orderCode + '-' + Math.floor(Date.now() / 1000), // dengan timestamp suffix
      gross_amount: '40000.00',
      payment_type: 'credit_card',
      currency: 'IDR',
      signature_key: 'dummy-sig'
    };

    console.log('📤 Mengirim test notification ke backend...\n');
    console.log('Payload:', JSON.stringify(notificationPayload, null, 2));
    console.log('\n');

    // Send ke backend via HTTP
    const response = await axios.post(
      'http://localhost:3000/api/payments/notification-test',
      notificationPayload,
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    console.log('✅ Response dari backend:');
    console.log(response.data);
    console.log('\n📋 Check payment status dengan query:');
    console.log(`GET http://localhost:3000/api/payments/status/reservation/89`);
    console.log('(dengan Authorization header)\n');

  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    process.exit(1);
  }
}

// Run test
testNotification();
