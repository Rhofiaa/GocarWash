#!/usr/bin/env node

/**
 * Manual Payment Test
 * Tests the payment endpoint directly without frontend
 */

const axios = require('axios');

const API_URL = 'http://localhost:3000';

async function testPayment() {
  try {
    console.log('=== TESTING PAYMENT ENDPOINT ===\n');

    // Step 1: Create test order
    console.log('1. Creating test order...');
    const orderResponse = await axios.post(`${API_URL}/api/reservations`, {
      name: 'Test User',
      plateNumber: 'B 1234 ABC',
      orderDate: '2025-12-15',
      timeOrder: '10:00',
      serviceId: 1,
      carSize: 'Sedan',
      finalPrice: 150000,
      userEmail: 'test@example.com'
    }, {
      headers: {
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIiwibmFtZSI6IlRlc3QgVXNlciIsInBob25lIjoiMDgxMjM0NTY3ODkiLCJyb2xlIjoidXNlciIsImlhdCI6MTc2NTAwMDAwMH0.test'
      }
    });

    const orderId = orderResponse.data.order_id;
    console.log('✓ Order created:', orderId, '\n');

    // Step 2: Create payment token
    console.log('2. Creating payment token...');
    console.log('Sending to: POST /api/payments/create-token');
    console.log('Body:', { order_id: orderId });
    
    const paymentResponse = await axios.post(`${API_URL}/api/payments/create-token`, {
      order_id: orderId
    }, {
      headers: {
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIiwibmFtZSI6IlRlc3QgVXNlciIsInBob25lIjoiMDgxMjM0NTY3ODkiLCJyb2xlIjoidXNlciIsImlhdCI6MTc2NTAwMDAwMH0.test'
      }
    });

    console.log('✓ Payment token received');
    console.log('Token:', paymentResponse.data.token ? 'YES' : 'NO');
    console.log('Redirect URL:', paymentResponse.data.redirect_url ? 'YES' : 'NO');
    console.log('\n✓ ALL TESTS PASSED!\n');

  } catch (error) {
    console.error('\n✗ ERROR:');
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    } else if (error.request) {
      console.error('No response from server');
      console.error('Is backend running on port 3000?');
    } else {
      console.error('Error:', error.message);
    }
  }
}

testPayment();
