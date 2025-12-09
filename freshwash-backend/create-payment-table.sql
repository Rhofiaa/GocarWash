-- Create payment table if it doesn't exist
CREATE TABLE IF NOT EXISTS payment (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id VARCHAR(100) NOT NULL,
  user_id INT,
  provider VARCHAR(50) NOT NULL DEFAULT 'midtrans',
  provider_transaction_id VARCHAR(255),
  amount DECIMAL(12, 2) NOT NULL,
  currency VARCHAR(10) NOT NULL DEFAULT 'IDR',
  status VARCHAR(20) DEFAULT 'pending' COMMENT 'pending, paid, failed, expired',
  payment_method VARCHAR(100),
  callback_url TEXT,
  expires_at TIMESTAMP NULL,
  paid_at TIMESTAMP NULL,
  raw_response LONGTEXT,
  signature VARCHAR(255),
  note TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL,
  FOREIGN KEY (order_id) REFERENCES orders(order_code) ON DELETE CASCADE,
  
  INDEX idx_order_id (order_id),
  INDEX idx_user_id (user_id),
  INDEX idx_provider (provider),
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
);
