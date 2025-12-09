const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth");
const paymentController = require("../controllers/paymentController");

// POST: Buat transaction token
router.post("/create-token", authMiddleware, async (req, res) => {
  try {
    console.log("\n=== PAYMENT CREATE-TOKEN REQUEST ===");
    console.log("Time:", new Date().toLocaleTimeString());
    console.log("User:", req.user);
    console.log("Body:", req.body);
    console.log("Auth:", req.headers.authorization ? "✓" : "✗");
    console.log("NOTIFICATION_URL configured:", process.env.NOTIFICATION_URL ? "✓" : "✗");
    console.log("NOTIFICATION_URL value:", process.env.NOTIFICATION_URL || "NOT SET");
    
    // Call the actual payment controller
    await paymentController.createPayment(req, res);
  } catch (error) {
    console.error("Error in route:", error);
    res.status(500).json({ message: "Route error", error: error.message });
  }
});

// POST: Notifikasi dari Midtrans
router.post("/notification", paymentController.paymentNotification);

// POST: Test endpoint untuk simulate Midtrans callback (untuk development/testing)
router.post("/notification-test", async (req, res) => {
  console.log("\n=== TEST NOTIFICATION RECEIVED ===");
  console.log("Timestamp:", new Date().toISOString());
  console.log("Test payload:", req.body);
  
  // Forward ke handler yang sebenarnya
  await paymentController.paymentNotification(req, res);
});

// GET: Cek status pembayaran
router.get("/check-status/:order_id", authMiddleware, paymentController.checkPaymentStatus);

// GET: Cek status pembayaran berdasarkan reservation ID
router.get("/status/reservation/:reservation_id", authMiddleware, paymentController.checkPaymentStatusByReservation);

// GET: Cek status pembayaran langsung dari Midtrans
router.get("/status-midtrans/:order_code", authMiddleware, paymentController.checkPaymentStatusFromMidtrans);

// POST: Pembayaran CASH - Admin ubah status jadi paid
router.post("/confirm-cash-payment/:order_id", authMiddleware, paymentController.confirmCashPayment);

module.exports = router;
