#!/usr/bin/env node

/**
 * Payment System Verification Script
 * Run this to verify all components are working correctly
 */

const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function divider() {
  console.log('\n' + '='.repeat(60) + '\n');
}

async function verifyPaymentSystem() {
  log('🔍 PAYMENT SYSTEM VERIFICATION', 'cyan');
  divider();

  const db = await mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'freshwash_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

  let passed = 0;
  let failed = 0;

  try {
    // Test 1: Payments Table
    log('Test 1: Payments Table Structure', 'blue');
    try {
      const [columns] = await db.execute(`DESCRIBE payments`);
      const columnNames = columns.map(c => c.Field);
      const requiredColumns = [
        'id', 'order_id', 'user_id', 'provider', 'provider_transaction_id',
        'amount', 'currency', 'status', 'payment_method', 'callback_url',
        'expires_at', 'paid_at', 'raw_response', 'created_at', 'updated_at'
      ];
      
      const allPresent = requiredColumns.every(col => columnNames.includes(col));
      if (allPresent) {
        log('  ✓ All required columns present', 'green');
        passed++;
      } else {
        const missing = requiredColumns.filter(col => !columnNames.includes(col));
        log(`  ✗ Missing columns: ${missing.join(', ')}`, 'red');
        failed++;
      }
    } catch (err) {
      log(`  ✗ Error: ${err.message}`, 'red');
      failed++;
    }

    divider();

    // Test 2: Orders Table
    log('Test 2: Orders Table', 'blue');
    try {
      const [orders] = await db.execute(
        'SELECT COUNT(*) as count FROM orders'
      );
      const count = orders[0].count;
      if (count > 0) {
        log(`  ✓ Found ${count} orders`, 'green');
        passed++;
      } else {
        log('  ⚠ No orders found (create some to test)', 'yellow');
      }
    } catch (err) {
      log(`  ✗ Error: ${err.message}`, 'red');
      failed++;
    }

    divider();

    // Test 3: Payments Data
    log('Test 3: Existing Payment Records', 'blue');
    try {
      const [stats] = await db.execute(`
        SELECT 
          COUNT(*) as total,
          SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) as paid,
          SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
          SUM(CASE WHEN status = 'expired' THEN 1 ELSE 0 END) as expired,
          SUM(CASE WHEN status = 'failed' THEN 1 ELSE 0 END) as failed
        FROM payments
      `);

      const s = stats[0];
      log(`  ✓ Total records: ${s.total}`, 'green');
      log(`    - Paid:    ${s.paid || 0}`, 'green');
      log(`    - Pending: ${s.pending || 0}`, 'yellow');
      log(`    - Expired: ${s.expired || 0}`, 'yellow');
      log(`    - Failed:  ${s.failed || 0}`, 'red');
      passed++;
    } catch (err) {
      log(`  ✗ Error: ${err.message}`, 'red');
      failed++;
    }

    divider();

    // Test 4: Midtrans Configuration
    log('Test 4: Midtrans Configuration', 'blue');
    const serverKey = process.env.MIDTRANS_SERVER_KEY;
    const clientKey = process.env.MIDTRANS_CLIENT_KEY;

    if (serverKey && serverKey.length > 0) {
      log('  ✓ MIDTRANS_SERVER_KEY set', 'green');
    } else {
      log('  ✗ MIDTRANS_SERVER_KEY not set', 'red');
      failed++;
    }

    if (clientKey && clientKey.length > 0) {
      log('  ✓ MIDTRANS_CLIENT_KEY set', 'green');
    } else {
      log('  ✗ MIDTRANS_CLIENT_KEY not set', 'red');
      failed++;
    }

    if (serverKey && clientKey) passed++;

    divider();

    // Test 5: Backend Files
    log('Test 5: Backend Files', 'blue');
    const files = [
      'controllers/paymentController.js',
      'routes/paymentRoutes.js',
      'config/midtrans.js',
    ];

    let filesOk = true;
    for (const file of files) {
      const filePath = path.join(__dirname, file);
      if (fs.existsSync(filePath)) {
        log(`  ✓ ${file}`, 'green');
      } else {
        log(`  ✗ ${file} not found`, 'red');
        filesOk = false;
      }
    }
    if (filesOk) passed++; else failed++;

    divider();

    // Test 6: Frontend Files
    log('Test 6: Frontend Files', 'blue');
    const frontendFiles = [
      'src/pages/Reservation.jsx',
      'src/config/midtrans.js',
    ];

    let frontendOk = true;
    const frontendPath = '../freshwash-frontend';
    for (const file of frontendFiles) {
      const filePath = path.join(__dirname, frontendPath, file);
      if (fs.existsSync(filePath)) {
        log(`  ✓ ${file}`, 'green');
      } else {
        log(`  ✗ ${file} not found`, 'red');
        frontendOk = false;
      }
    }
    if (frontendOk) passed++; else failed++;

    divider();

    // Test 7: Database Query Test
    log('Test 7: Payment Insertion Query', 'blue');
    try {
      const testResult = await db.execute(
        `INSERT INTO payments 
         (order_id, user_id, provider, amount, currency, status, callback_url, raw_response, created_at, updated_at) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
        [
          'TEST-VERIFY-' + Date.now(),
          1,
          'midtrans',
          25000,
          'IDR',
          'pending',
          'http://localhost:5175/test',
          JSON.stringify({ test: true })
        ]
      );
      log(`  ✓ Query executed successfully (ID: ${testResult[0].insertId})`, 'green');
      passed++;
    } catch (err) {
      log(`  ✗ Query failed: ${err.message}`, 'red');
      failed++;
    }

    divider();

    // Summary
    log('📊 VERIFICATION SUMMARY', 'cyan');
    divider();
    log(`Passed: ${passed}`, 'green');
    log(`Failed: ${failed}`, failed > 0 ? 'red' : 'green');
    divider();

    if (failed === 0) {
      log('✨ ALL TESTS PASSED - System is ready!', 'green');
    } else {
      log(`⚠️  ${failed} test(s) failed - Please review above`, 'red');
    }

  } catch (error) {
    log(`Verification error: ${error.message}`, 'red');
    process.exit(1);
  } finally {
    await db.end();
  }

  process.exit(failed > 0 ? 1 : 0);
}

verifyPaymentSystem();
