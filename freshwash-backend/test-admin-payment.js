const db = require("./config/db");

async function testPaymentStatus() {
  try {
    // Check if payments table exists dan apa struktur-nya
    const [paymentRows] = await db.execute(`
      SELECT * FROM payments LIMIT 5
    `);
    
    console.log("=== PAYMENTS TABLE DATA ===");
    console.log(JSON.stringify(paymentRows, null, 2));

    // Check orders dengan payment info
    const [orderPayments] = await db.execute(`
      SELECT 
        o.order_id,
        o.plate_number,
        p.status AS payment_status
      FROM orders o
      LEFT JOIN payments p ON o.order_id = p.order_id
      LIMIT 10
    `);
    
    console.log("\n=== ORDERS WITH PAYMENTS ===");
    console.log(JSON.stringify(orderPayments, null, 2));

    process.exit(0);
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
}

testPaymentStatus();
