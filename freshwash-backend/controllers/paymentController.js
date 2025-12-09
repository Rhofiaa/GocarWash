const midtransClient = require("midtrans-client");
const db = require("../config/db");
const dotenv = require("dotenv");

dotenv.config();

// Lazy initialization - akan dibuat saat dibutuhkan
let snap = null;

function getSnap() {
  if (!snap) {
    console.log("Initializing Snap...");
    snap = new midtransClient.Snap({
      isProduction: false,
      serverKey: process.env.MIDTRANS_SERVER_KEY,
      clientKey: process.env.MIDTRANS_CLIENT_KEY,
    });
    console.log("Snap initialized with keys:", {
      serverKey: process.env.MIDTRANS_SERVER_KEY ? "SET" : "NOT SET",
      clientKey: process.env.MIDTRANS_CLIENT_KEY ? "SET" : "NOT SET",
    });
  }
  return snap;
}

// ===========================
// POST: Buat transaksi pembayaran
// ===========================
exports.createPayment = async (req, res) => {
  try {
    const { order_id, order_code, callback_url } = req.body;
    const user_id = req.user?.id;

    console.log("=== CREATE PAYMENT REQUEST ===");
    console.log("Order ID received:", order_id);
    console.log("Order Code received:", order_code);
    console.log("User ID:", user_id);
    console.log("Callback URL:", callback_url);

    if (!order_id) {
      console.log("Error: Order ID tidak ditemukan");
      return res.status(400).json({ message: "Order ID tidak ditemukan" });
    }

    // Ambil data order dari database menggunakan order_id (numeric ID)
    const [orders] = await db.execute("SELECT * FROM orders WHERE order_id = ?", [order_id]);

    console.log("Orders found:", orders.length);

    if (orders.length === 0) {
      console.log("Error: Order tidak ditemukan di database dengan order_id:", order_id);
      return res.status(404).json({ message: "Order tidak ditemukan" });
    }

    const order = orders[0];
    console.log("Order data:", {
      order_code: order.order_code,
      final_price: order.final_price,
      customer_name: order.customer_name,
    });

    // Buat parameter untuk Midtrans
    // Generate unique order_id dengan menambahkan timestamp (Midtrans memerlukan order_id yang unik)
    // Format: order_code-timestamp (contoh: FW-20251209-1112-89-1765177399)
    const uniqueOrderId = `${order.order_code}-${Math.floor(Date.now() / 1000)}`;
    
    const parameter = {
      transaction_details: {
        order_id: uniqueOrderId, // Gunakan unique order_id dengan timestamp
        gross_amount: parseInt(order.final_price),
      },
      customer_details: {
        first_name: order.customer_name,
        email: req.user?.email || "customer@example.com",
        phone: req.user?.phone || "08123456789",
      },
      item_details: [
        {
          id: order.order_id,
          price: parseInt(order.final_price),
          quantity: 1,
          name: `Layanan Cuci - ${order.plate_number}`,
        },
      ],
      callbacks: {
        finish: callback_url || `${process.env.BASE_URL || 'http://localhost:5173'}/your-reservation`,
        unfinish: callback_url || `${process.env.BASE_URL || 'http://localhost:5173'}/your-reservation`,
        error: callback_url || `${process.env.BASE_URL || 'http://localhost:5173'}/your-reservation`,
      },
      notifications: {
        url_notification: `${process.env.NOTIFICATION_URL || 'http://localhost:3000'}/api/payments/notification`,
      },
    };

    console.log("Midtrans parameter:", JSON.stringify(parameter, null, 2));

    // Buat transaction token dari Midtrans
    console.log("Creating Midtrans transaction...");
    const snap = getSnap();
    const transaction = await snap.createTransaction(parameter);

    console.log("Transaction created successfully:", {
      token: transaction.token ? "✓" : "✗",
      redirect_url: transaction.redirect_url ? "✓" : "✗",
    });

    // Cek apakah sudah ada payment record untuk order ini
    const [existingPayment] = await db.execute(
      "SELECT * FROM payments WHERE order_id = ?",
      [order.order_code]
    );

    if (existingPayment.length > 0) {
      // Update existing payment record
      console.log("Updating existing payment record...");
      await db.execute(
        `UPDATE payments SET 
         user_id = ?, provider = ?, amount = ?, currency = ?, status = ?, callback_url = ?, raw_response = ?, updated_at = NOW()
         WHERE order_id = ?`,
        [
          user_id,
          "midtrans",
          order.final_price,
          "IDR",
          "pending",
          callback_url || null,
          JSON.stringify({ token: transaction.token, redirect_url: transaction.redirect_url }),
          order.order_code
        ]
      );
      console.log("Payment record updated");
    } else {
      // Simpan payment record baru ke tabel payments
      console.log("Creating new payment record...");
      await db.execute(
        `INSERT INTO payments 
         (order_id, user_id, provider, amount, currency, status, callback_url, raw_response, created_at, updated_at) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
        [
          order.order_code,
          user_id,
          "midtrans",
          order.final_price,
          "IDR",
          "pending",
          callback_url || null,
          JSON.stringify({ token: transaction.token, redirect_url: transaction.redirect_url })
        ]
      );
      console.log("Payment record created");
    }

    res.json({
      token: transaction.token,
      redirect_url: transaction.redirect_url,
    });
  } catch (error) {
    console.error("=== ERROR CREATING PAYMENT ===");
    console.error("Error type:", error.constructor.name);
    console.error("Error message:", error.message);
    console.error("Error stack:", error.stack);
    console.error("Full error:", error);
    
    res.status(500).json({ 
      message: "Gagal membuat transaksi pembayaran",
      error: error.message 
    });
  }
};

// ===========================
// POST: Notifikasi dari Midtrans
// ===========================
exports.paymentNotification = async (req, res) => {
  try {
    const { order_id, transaction_status, transaction_id, payment_type } = req.body;

    console.log("=== PAYMENT NOTIFICATION RECEIVED ===");
    console.log("Timestamp:", new Date().toISOString());
    console.log("Notification data:", {
      order_id,
      transaction_status,
      transaction_id,
      payment_type,
    });

    if (!order_id || !transaction_id) {
      console.log("Invalid notification: Missing order_id or transaction_id");
      return res.status(400).json({ message: "Invalid notification data" });
    }

    // Extract original order_code dari unique order_id
    // Format: FW-20251209-1112-89-1765177399 -> FW-20251209-1112-89
    // Split by '-' dan ambil 4 elemen pertama
    const orderCodeParts = order_id.split('-');
    const originalOrderCode = orderCodeParts.slice(0, 4).join('-');
    
    console.log("Order ID parsing:", {
      received_order_id: order_id,
      extracted_order_code: originalOrderCode,
    });

    // Cek payment record di database - gunakan extracted order_code
    const [payments] = await db.execute(
      "SELECT * FROM payments WHERE order_id = ? AND provider = ?",
      [originalOrderCode, "midtrans"]
    );

    console.log("Payment records found:", payments.length);

    if (payments.length === 0) {
      console.log("❌ Payment record not found for order:", originalOrderCode);
      return res.status(404).json({ message: "Payment record not found" });
    }

    const payment = payments[0];

    // Tentukan status berdasarkan transaction_status dari Midtrans
    let paymentStatus = "pending";
    let orderStatus = "pending";

    if (transaction_status === "settlement") {
      paymentStatus = "paid";
      orderStatus = "scheduled"; // Berubah ke scheduled setelah pembayaran sukses
    } else if (transaction_status === "pending") {
      paymentStatus = "pending";
      orderStatus = "pending";
    } else if (transaction_status === "deny" || transaction_status === "cancel" || transaction_status === "expire") {
      paymentStatus = "expired";
      orderStatus = "pending";
    }

    // Update payment record dengan transaction_id dan status
    const updatePaymentResult = await db.execute(
      `UPDATE payments 
       SET provider_transaction_id = ?, status = ?, payment_method = ?, paid_at = ?, raw_response = ?, updated_at = NOW()
       WHERE id = ?`,
      [
        transaction_id,
        paymentStatus,
        payment_type || null,
        paymentStatus === "paid" ? new Date() : null,
        JSON.stringify(req.body),
        payment.id
      ]
    );

    console.log("Payment record update result:", {
      affectedRows: updatePaymentResult[0].affectedRows,
      payment_id: payment.id,
      new_status: paymentStatus,
    });

    // Update order status jika pembayaran sukses
    if (paymentStatus === "paid") {
      const updateOrderResult = await db.execute(
        `UPDATE orders SET status = ?, payment_status = ? WHERE order_code = ?`,
        [orderStatus, paymentStatus, originalOrderCode]
      );

      console.log("✅ Order status updated:", {
        affectedRows: updateOrderResult[0].affectedRows,
        order_code: originalOrderCode,
        new_status: orderStatus,
        new_payment_status: paymentStatus,
      });
    } else {
      console.log("Order status not updated (payment status is not 'paid')");
    }

    res.json({ message: "Notification processed successfully" });
  } catch (error) {
    console.error("=== ERROR PROCESSING NOTIFICATION ===");
    console.error("Error timestamp:", new Date().toISOString());
    console.error("Error message:", error.message);
    console.error("Error stack:", error.stack);
    res.status(500).json({ message: "Failed to process notification" });
  }
};

// ===========================
// GET: Cek status pembayaran
// ===========================
exports.checkPaymentStatus = async (req, res) => {
  try {
    const { order_id } = req.params;

    console.log("=== CHECK PAYMENT STATUS ===");
    console.log("Order ID:", order_id);

    // Cek order
    const [orders] = await db.execute("SELECT * FROM orders WHERE order_id = ?", [order_id]);

    if (orders.length === 0) {
      return res.status(404).json({ message: "Order tidak ditemukan" });
    }

    const order = orders[0];

    // Cek payment record
    const [payments] = await db.execute(
      "SELECT * FROM payments WHERE order_id = ? ORDER BY created_at DESC LIMIT 1",
      [order.order_code]
    );

    if (payments.length === 0) {
      return res.json({
        order_id: order.order_id,
        order_code: order.order_code,
        status: order.status,
        payment_status: "unpaid",
        has_payment_record: false,
      });
    }

    const payment = payments[0];

    res.json({
      order_id: order.order_id,
      order_code: order.order_code,
      status: order.status,
      payment_status: payment.status,
      transaction_id: payment.provider_transaction_id,
      payment_method: payment.payment_method,
      amount: payment.amount,
      paid_at: payment.paid_at,
      has_payment_record: true,
    });
  } catch (error) {
    console.error("Error checking payment status:", error);
    res.status(500).json({ message: "Gagal mengecek status pembayaran" });
  }
};

// ===========================
// GET: Cek status pembayaran berdasarkan reservation ID
// ===========================
exports.checkPaymentStatusByReservation = async (req, res) => {
  try {
    const { reservation_id } = req.params;

    // Cari order berdasarkan reservation ID
    const [orders] = await db.execute(
      "SELECT order_id, order_code, status FROM orders WHERE order_id = ?",
      [reservation_id]
    );

    if (orders.length === 0) {
      return res.json({
        payment_status: "unpaid",
        has_payment_record: false,
        message: "Order tidak ditemukan"
      });
    }

    const order = orders[0];

    // Cari payment record berdasarkan order_code
    const [payments] = await db.execute(
      "SELECT id, status, provider_transaction_id, payment_method, amount, paid_at FROM payments WHERE order_id = ? ORDER BY created_at DESC LIMIT 1",
      [order.order_code]
    );

    if (payments.length === 0) {
      return res.json({
        order_id: order.order_id,
        order_code: order.order_code,
        status: order.status,
        payment_status: "unpaid",
        has_payment_record: false,
      });
    }

    const payment = payments[0];

    res.json({
      order_id: order.order_id,
      order_code: order.order_code,
      status: order.status,
      payment_status: payment.status,
      transaction_id: payment.provider_transaction_id,
      payment_method: payment.payment_method,
      amount: payment.amount,
      paid_at: payment.paid_at,
      has_payment_record: true,
    });
  } catch (error) {
    console.error("Error checking payment status by reservation:", error);
    res.status(500).json({ message: "Gagal mengecek status pembayaran" });
  }
};

// ===========================
// GET: Check payment status langsung dari Midtrans
// ===========================
exports.checkPaymentStatusFromMidtrans = async (req, res) => {
  try {
    const { order_code } = req.params;

    console.log("=== CHECK PAYMENT STATUS FROM MIDTRANS ===");
    console.log("Order Code:", order_code);

    // Get payment record untuk get unique order ID yang di-sent ke Midtrans
    const [payments] = await db.execute(
      "SELECT * FROM payments WHERE order_id = ? ORDER BY created_at DESC LIMIT 1",
      [order_code]
    );

    if (payments.length === 0) {
      console.log("Payment record not found for order:", order_code);
      return res.json({
        status: "not_found",
        payment_status: "unpaid",
        message: "Payment record not found in database"
      });
    }

    const payment = payments[0];

    // Jika sudah ada transaction ID dari callback, gunakan itu
    if (payment.provider_transaction_id) {
      console.log("Already have transaction ID from callback:", payment.provider_transaction_id);
      return res.json({
        status: "found",
        payment_status: payment.status,
        transaction_id: payment.provider_transaction_id,
        payment_method: payment.payment_method,
        source: "database"
      });
    }

    // Jika belum ada transaction ID, query ke Midtrans
    // Midtrans memerlukan unique order ID yang di-send (dengan timestamp suffix)
    // Tapi kita hanya punya order_code, jadi kita perlu cari dari raw_response
    const rawResponse = payment.raw_response ? JSON.parse(payment.raw_response) : null;
    
    if (!rawResponse || !rawResponse.token) {
      console.log("Cannot query Midtrans: no token in raw_response");
      return res.json({
        status: "found_pending",
        payment_status: payment.status,
        source: "database",
        message: "Payment status masih pending, belum ada callback dari Midtrans"
      });
    }

    console.log("Attempting to query Midtrans for transaction status...");
    const snap = getSnap();

    // Coba query dengan order_code saja (tanpa timestamp)
    // Ini mungkin tidak work karena Midtrans expect unique order ID
    // Tapi worth trying
    try {
      const transactionStatus = await snap.transaction.status(order_code);
      
      console.log("Midtrans transaction status:", transactionStatus);

      // Update payment record jika dapat response dari Midtrans
      if (transactionStatus.transaction_status === 'settlement') {
        const updateResult = await db.execute(
          `UPDATE payments 
           SET status = ?, payment_method = ?, paid_at = NOW(), updated_at = NOW()
           WHERE id = ?`,
          ['paid', transactionStatus.payment_type || null, payment.id]
        );
        
        console.log("Payment updated from Midtrans query:", updateResult[0].affectedRows);
        
        // Update order status
        await db.execute(
          `UPDATE orders SET status = ?, payment_status = ? WHERE order_code = ?`,
          ['scheduled', 'paid', order_code]
        );
      }

      return res.json({
        status: "found",
        payment_status: transactionStatus.transaction_status === 'settlement' ? 'paid' : 'pending',
        transaction_id: transactionStatus.transaction_id,
        payment_method: transactionStatus.payment_type,
        source: "midtrans_api"
      });
    } catch (midtransError) {
      console.log("Midtrans query error (expected):", midtransError.message);
      // Ini expected karena order_code saja tidak cukup untuk query
      // Midtrans memerlukan exact order_id yang di-send saat create transaction
      
      
      return res.json({
        status: "found_pending",
        payment_status: payment.status,
        source: "database",
        message: "Payment masih pending, belum ada settlement dari Midtrans"
      });
    }

  } catch (error) {
    console.error("Error checking Midtrans status:", error);
    res.status(500).json({ message: "Gagal mengecek status pembayaran dari Midtrans" });
  }
};

// ===========================
// POST: Konfirmasi pembayaran CASH oleh Admin
// ===========================
exports.confirmCashPayment = async (req, res) => {
  try {
    const { order_id } = req.params;
    const user_id = req.user?.id;

    console.log("=== CONFIRM CASH PAYMENT ===");
    console.log("Order ID:", order_id);
    console.log("User ID:", user_id);

    // Get order data
    const [orders] = await db.execute(
      "SELECT order_code FROM orders WHERE order_id = ?",
      [order_id]
    );

    if (orders.length === 0) {
      return res.status(404).json({ message: "Pesanan tidak ditemukan" });
    }

    const order_code = orders[0].order_code;

    // Check if payment already exists
    const [existingPayment] = await db.execute(
      "SELECT * FROM payments WHERE order_id = ?",
      [order_code]
    );

    if (existingPayment.length > 0) {
      // Update existing payment
      await db.execute(
        "UPDATE payments SET status = 'paid', payment_method = 'cash', provider_transaction_id = ?, updated_at = NOW() WHERE order_id = ?",
        [`CASH-${Date.now()}`, order_code]
      );
    } else {
      // Insert new payment record
      await db.execute(
        "INSERT INTO payments (order_id, status, payment_method, provider_transaction_id, created_at) VALUES (?, 'paid', 'cash', ?, NOW())",
        [order_code, `CASH-${Date.now()}`]
      );
    }

    // Update order status to scheduled
    await db.execute(
      "UPDATE orders SET status = 'scheduled' WHERE order_id = ?",
      [order_id]
    );

    console.log("✓ Cash payment confirmed");

    return res.json({
      message: "Pembayaran cash berhasil dikonfirmasi",
      order_id: order_id,
      order_code: order_code,
      payment_method: "cash",
      status: "paid"
    });

  } catch (error) {
    console.error("Error confirming cash payment:", error);
    res.status(500).json({ message: "Gagal mengkonfirmasi pembayaran cash", error: error.message });
  }
};

