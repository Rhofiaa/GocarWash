const mysql = require('mysql2/promise');

async function migrateDatabase() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'freshwash_db'
  });

  try {
    console.log('=== DATABASE MIGRATION ===\n');
    
    // Check current columns
    const [columns] = await connection.execute('DESCRIBE orders');
    const columnNames = columns.map(c => c.Field);
    console.log('Current columns:', columnNames.join(', '));
    console.log('');

    // Add transaction_id if missing
    if (!columnNames.includes('transaction_id')) {
      console.log('Adding transaction_id column...');
      await connection.execute(`
        ALTER TABLE orders 
        ADD COLUMN transaction_id VARCHAR(255) DEFAULT NULL
      `);
      console.log('✓ transaction_id column added\n');
    } else {
      console.log('✓ transaction_id column already exists\n');
    }

    // Verify payment_status exists
    if (!columnNames.includes('payment_status')) {
      console.log('Adding payment_status column...');
      await connection.execute(`
        ALTER TABLE orders 
        ADD COLUMN payment_status VARCHAR(20) DEFAULT 'unpaid'
      `);
      console.log('✓ payment_status column added\n');
    } else {
      console.log('✓ payment_status column already exists\n');
    }

    // Show final schema
    const [finalColumns] = await connection.execute('DESCRIBE orders');
    console.log('Final schema:');
    finalColumns.forEach(col => {
      console.log(`  - ${col.Field} (${col.Type})`);
    });

    console.log('\n✓ Database migration complete');
    
  } catch (error) {
    console.error('✗ Migration failed:', error.message);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

migrateDatabase().then(() => process.exit(0));
