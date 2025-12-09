const db = require('./config/db');

async function addQueueNumberColumn() {
  try {
    // Check if column exists
    const [result] = await db.execute('SHOW COLUMNS FROM orders LIKE "queue_number"');
    
    if (result.length === 0) {
      // Add queue_number column
      await db.execute('ALTER TABLE orders ADD COLUMN queue_number INT UNIQUE DEFAULT NULL AFTER order_code');
      console.log('✓ queue_number column added to orders table');
    } else {
      console.log('✓ queue_number column already exists');
    }

    // Check if queue_counter table exists
    const [tableCheck] = await db.execute('SHOW TABLES LIKE "queue_counter"');
    if (tableCheck.length === 0) {
      // Create queue_counter table
      await db.execute(`
        CREATE TABLE queue_counter (
          id INT PRIMARY KEY AUTO_INCREMENT,
          queue_date DATE UNIQUE NOT NULL,
          last_queue_number INT DEFAULT 0,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
      `);
      console.log('✓ queue_counter table created');
    } else {
      console.log('✓ queue_counter table already exists');
    }

    console.log('✓ Database migration completed successfully');
    process.exit(0);
  } catch (err) {
    console.error('✗ Migration error:', err.message);
    process.exit(1);
  }
}

addQueueNumberColumn();
