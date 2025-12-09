const express = require("express");
const router = express.Router();
const db = require("../config/db");
const adminMiddleware = require("../middlewares/admin"); // optional if you want admin-only access

const validStatuses = [
  "pending",
  "scheduled",
  "dibatalkan",
  "dalam_antrian",
  "sedang_dicuci",
  "pencucian_selesai",
  "selesai",
];

// GET: Ambil semua reservasi untuk admin
router.get("/reservations", adminMiddleware, async (req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT 
        o.order_id AS id,
        o.queue_number,
        u.name,
        u.phone_number AS phone_number,
        o.plate_number AS plate,
        s.name AS service,
        o.car_size,
        o.final_price AS price,
        o.order_date,
        o.time_order,
        o.status,
        p.status AS payment_status
      FROM orders o
      JOIN users u ON o.user_id = u.user_id
      JOIN services s ON o.service_id = s.service_id
      LEFT JOIN payments p ON o.order_code = p.order_id
      ORDER BY o.order_date DESC, o.time_order DESC
    `);

    // Format harga ke IDR
    const formatted = rows.map((row) => {
      // Handle date dengan benar - MySQL DATE type
      let orderDateStr = row.order_date;
      if (row.order_date instanceof Date) {
        // Jika Date object, ambil tanggal lokal (tidak convert ke ISO yang bisa berubah timezone)
        const year = row.order_date.getFullYear();
        const month = String(row.order_date.getMonth() + 1).padStart(2, '0');
        const day = String(row.order_date.getDate()).padStart(2, '0');
        orderDateStr = `${year}-${month}-${day}`;
      }
      // Jika sudah string, gunakan as-is (format sudah YYYY-MM-DD dari MySQL)

      return {
        ...row,
        price: `Rp${parseInt(row.price).toLocaleString("id-ID")}`,
        order_date: orderDateStr,
      };
    });

    res.json(formatted);
  } catch (err) {
    console.error("Gagal mengambil data reservasi:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// PATCH: Update status reservasi
router.patch("/reservations/:id/status", async (req, res) => {
  const orderId = req.params.id;
  const { status } = req.body;

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: "Status tidak valid." });
  }

  try {
    await db.execute("UPDATE orders SET status = ? WHERE order_id = ?", [status, orderId]);
    res.json({ message: "Status reservasi berhasil diperbarui." });
  } catch (err) {
    console.error("Gagal mengubah status:", err);
    res.status(500).json({ message: "Gagal mengubah status." });
  }
});

// DELETE: Hapus reservasi
router.delete("/reservations/:id", async (req, res) => {
  const orderId = req.params.id;
  try {
    await db.execute("DELETE FROM orders WHERE order_id = ?", [orderId]);
    res.json({ message: "Reservasi berhasil dihapus." });
  } catch (err) {
    console.error("Gagal menghapus reservasi:", err);
    res.status(500).json({ message: "Gagal menghapus reservasi." });
  }
});

module.exports = router;
