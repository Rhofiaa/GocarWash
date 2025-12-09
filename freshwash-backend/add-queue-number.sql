-- Add queue_number column to orders table
ALTER TABLE orders ADD COLUMN queue_number INT UNIQUE DEFAULT NULL AFTER order_code;

-- Create a sequence/counter for queue numbers per day
CREATE TABLE IF NOT EXISTS queue_counter (
  id INT PRIMARY KEY AUTO_INCREMENT,
  queue_date DATE UNIQUE NOT NULL,
  last_queue_number INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
