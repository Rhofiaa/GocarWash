const db = require('./config/db');

(async () => {
  try {
    const [rows] = await db.execute('SELECT order_id, order_code, customer_name, final_price, status FROM orders WHERE status != "dibatalkan" LIMIT 5');
    console.log('Available orders:');
    rows.forEach(r => console.log(`  ID: ${r.order_id}, Code: ${r.order_code}, Customer: ${r.customer_name}, Price: ${r.final_price}`));
  } catch(e) {
    console.error(e.message);
  }
  process.exit(0);
})();
