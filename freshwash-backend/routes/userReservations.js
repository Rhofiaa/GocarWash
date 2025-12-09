const express = require("express");
const router = express.Router();
const db = require("../config/db");
const authMiddleware = require("../middlewares/auth");

router.get("/reservations", authMiddleware, async (req, res) => {
  const userId = req.user.id;
  try {
    const [rows] = await db.execute(
      `SELECT o.order_id AS id, o.order_code, o.queue_number, o.plate_number, o.order_date, o.time_order, o.final_price, o.car_size, o.status, o.created_at AS createdAt, s.name AS service_name
       FROM orders o
       JOIN services s ON o.service_id = s.service_id
       WHERE o.user_id = ?
       ORDER BY o.created_at DESC, o.order_date DESC, o.time_order DESC`,
      [userId]
    );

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

      const timeOrderStr = typeof row.time_order === "string" ? row.time_order : row.time_order.toString().slice(0, 5);

      return {
        id: row.id,
        order_code: row.order_code,
        queue_number: row.queue_number,
        createdAt: row.createdAt,
        plateNumber: row.plate_number,
        plate_number: row.plate_number,
        orderDate: orderDateStr,
        order_date: orderDateStr,
        date: `${orderDateStr} ${timeOrderStr}`,
        timeOrder: timeOrderStr,
        time_order: timeOrderStr,
        time: timeOrderStr,
        servicePackage: row.service_name,
        final_price: row.final_price,
        carSize: row.car_size,
        car_size: row.car_size,
        status: row.status,
        orderId: `FW-${orderDateStr.replace(/-/g, "")}-${timeOrderStr.replace(":", "")}-${row.id}`,
      };
    });

    res.json(formatted);
  } catch (err) {
    console.error("Gagal mengambil data reservasi:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/reservations/:id", authMiddleware, async (req, res) => {
  const userId = req.user.id;
  const orderId = req.params.id;
  try {
    // Check jika reservasi milik user
    const [check] = await db.execute(
      "SELECT * FROM orders WHERE order_id = ? AND user_id = ?", 
      [orderId, userId]
    );
    
    if (check.length === 0) {
      return res.status(404).json({ message: "Reservasi tidak ditemukan atau bukan milik Anda." });
    }

    const order = check[0];

    // Check jika sudah dibayar - tidak bisa dihapus
    const [paymentCheck] = await db.execute(
      "SELECT * FROM payments WHERE order_id = ? AND status = ?",
      [order.order_code, "paid"]
    );

    if (paymentCheck.length > 0) {
      return res.status(400).json({ 
        message: "Tidak bisa menghapus reservasi yang sudah dibayar. Hubungi admin untuk bantuan." 
      });
    }

    // Hapus order dari database (jangan ada di history)
    await db.execute(
      "DELETE FROM orders WHERE order_id = ?", 
      [orderId]
    );

    // Kurangi queue_number di queue_counter untuk membuat nomor antrian bisa digunakan kembali
    const orderDate = order.order_date;
    if (orderDate instanceof Date) {
      const year = orderDate.getFullYear();
      const month = String(orderDate.getMonth() + 1).padStart(2, '0');
      const day = String(orderDate.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;
      
      await db.execute(
        `UPDATE queue_counter SET last_queue_number = last_queue_number - 1 WHERE queue_date = ? AND last_queue_number > 0`,
        [dateStr]
      );
    }

    res.json({ message: "Reservasi berhasil dihapus." });
  } catch (err) {
    console.error("Gagal menghapus reservasi:", err);
    res.status(500).json({ message: "Gagal menghapus reservasi." });
  }
});

router.post("/reservations/:id/review", authMiddleware, async (req, res) => {
  const userId = req.user.id;
  const orderId = req.params.id;
  const { rating, comment } = req.body;

  try {
    const [orderRows] = await db.execute("SELECT service_id FROM orders WHERE order_id = ? AND user_id = ?", [
      orderId,
      userId,
    ]);

    if (orderRows.length === 0) {
      return res.status(404).json({ message: "Reservasi tidak ditemukan." });
    }

    const serviceId = orderRows[0].service_id;

    await db.execute("INSERT INTO reviews (user_id, order_id, service_id, rating, comment) VALUES (?, ?, ?, ?, ?)", [
      userId,
      orderId,
      serviceId,
      rating,
      comment,
    ]);

    res.json({ message: "Review berhasil disimpan." });
  } catch (err) {
    console.error("Gagal menyimpan review:", err);
    res.status(500).json({ message: "Gagal menyimpan review." });
  }
});

module.exports = router;
