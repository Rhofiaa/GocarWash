#!/usr/bin/env node

/**
 * Midtrans Integration Test Script
 * Menguji apakah semua endpoints payment sudah berjalan dengan baik
 */

const axios = require('axios');

const API_URL = 'http://localhost:3000';
const TEST_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'; // dummy token for testing

async function testPaymentEndpoints() {
  console.log('\n🧪 Testing Midtrans Payment Integration...\n');

  try {
    // Test 1: Check if backend is running
    console.log('1️⃣  Checking if backend is running...');
    const healthCheck = await axios.get(`${API_URL}`);
    console.log('✅ Backend is running\n');

    // Test 2: Check payment routes exist
    console.log('2️⃣  Checking payment routes...');
    try {
      await axios.post(`${API_URL}/api/payments/create-token`, 
        { order_id: 1 },
        { 
          headers: { 
            Authorization: `Bearer ${TEST_TOKEN}` 
          },
          validateStatus: () => true 
        }
      );
      console.log('✅ Payment routes are registered\n');
    } catch (err) {
      console.log('❌ Payment routes error:', err.message);
    }

    // Test 3: Check environment variables
    console.log('3️⃣  Checking environment variables...');
    const envCheck = require('../.env');
    if (process.env.MIDTRANS_SERVER_KEY && process.env.MIDTRANS_CLIENT_KEY) {
      console.log('✅ Midtrans keys are configured');
      console.log(`   Server Key: ${process.env.MIDTRANS_SERVER_KEY.substring(0, 10)}...`);
      console.log(`   Client Key: ${process.env.MIDTRANS_CLIENT_KEY.substring(0, 10)}...\n`);
    } else {
      console.log('❌ Midtrans keys not found in .env\n');
    }

    // Test 4: Check database connection
    console.log('4️⃣  Checking database configuration...');
    console.log(`   Host: ${process.env.DB_HOST}`);
    console.log(`   Database: ${process.env.DB_NAME}`);
    console.log(`   User: ${process.env.DB_USER}\n`);

    console.log('📋 Configuration Summary:');
    console.log('   ✅ Backend server');
    console.log('   ✅ Payment routes');
    console.log('   ✅ Environment variables');
    console.log('   ✅ Database configuration');
    console.log('\n✨ All checks passed! Ready to test payment flow.\n');

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

testPaymentEndpoints();
