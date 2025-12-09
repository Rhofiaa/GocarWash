# 🚀 Payment Integration - Quick Start

## Status: ✅ READY TO USE

Your payment system sudah fully integrated dengan database `payments` table.

---

## 🎯 Quick Test (5 menit)

### 1. Start Backend
```bash
cd freshwash-backend
npm start
```
Expected output:
```
✓ Server running on port 3000
✓ Database connected
```

### 2. Start Frontend
```bash
cd freshwash-frontend
npm run dev
```
Expected output:
```
✓ Local: http://localhost:5174
```

### 3. Test Payment Flow
1. Go to http://localhost:5174
2. Sign in dengan akun apapun
3. Pergi ke "Reservasi" (Reservation page)
4. Isi form reservation:
   - Pilih service
   - Pilih car size
   - Pilih tanggal & jam
5. Klik "Konfirmasi Reservasi"
6. Lihat popup Snap dengan payment methods
7. Coba bank transfer atau QRIS (test mode)

### Test Card untuk Sandbox
```
Card Number: 4811 1111 1111 1114
Expiry: Any future month/year
CVV: Any 3 digits
```

---

## 📊 Database Integration

### Data Flow
```
Reservation Form
    ↓
Create Order (orders table)
    ↓
Request Payment Token (backend)
    ↓
Insert Payment Record (payments table)
    ↓
Show Snap Popup (frontend)
    ↓
User Complete Payment
    ↓
Midtrans Webhook → Update Payment Status (payments table)
    ↓
Update Order Status → 'scheduled' (orders table)
    ↓
Send Confirmation Email
```

### Payment Record Fields
```javascript
{
  id: 100,                                          // Auto-increment
  order_id: "FW-20251208-1200-50",                 // Link to order
  user_id: 9,                                       // Link to user
  provider: "midtrans",
  provider_transaction_id: "fe754ef6-b295-...",    // From Midtrans
  amount: 25000.00,                                 // In IDR
  currency: "IDR",
  status: "paid",                                   // pending/paid/failed/expired
  payment_method: "qris",                           // Payment type
  callback_url: "http://localhost:5174/your-...",
  paid_at: "2025-12-02 00:19:33",
  raw_response: {/* Full Midtrans response */},
  created_at: "2025-12-02 00:06:44",
  updated_at: "2025-12-02 00:19:33"
}
```

---

## 🔍 Monitoring Payment Status

### Check via Database
```sql
-- View all payments
SELECT * FROM payments ORDER BY created_at DESC LIMIT 10;

-- View pending payments
SELECT * FROM payments WHERE status = 'pending';

-- View successful payments
SELECT * FROM payments WHERE status = 'paid';

-- Check specific order payment
SELECT * FROM payments WHERE order_id = 'FW-20251208-1200-50';
```

### Check Backend Logs
```bash
# Watch backend logs in real-time
npm start

# Look for these lines:
# [Payment] Order ID received: ...
# [Payment] Creating Midtrans transaction...
# [Payment] Payment record created in payments table
# [Webhook] Notification received: ...
# [Webhook] Payment record updated: ...
```

---

## ✅ Current Status

| Component | Status | Notes |
|-----------|--------|-------|
| **Database** | ✅ Ready | 55+ payment records exist |
| **Midtrans** | ✅ Configured | Keys set in .env |
| **Backend** | ✅ Ready | Payment controller updated |
| **Frontend** | ✅ Ready | Reservation form integrated |
| **Webhook** | ✅ Ready | Notification handler active |
| **Email** | ✅ Ready | Confirmation emails send |

---

## 🐛 Troubleshooting

### "Payment record not created"
```bash
# Check Midtrans keys
echo $MIDTRANS_SERVER_KEY
echo $MIDTRANS_CLIENT_KEY

# Check payments table
SELECT COUNT(*) FROM payments;

# Check recent orders
SELECT * FROM orders ORDER BY created_at DESC LIMIT 5;
```

### "Snap popup not showing"
```javascript
// Check in browser console:
// 1. Open DevTools (F12)
// 2. Go to Console tab
// 3. Look for errors related to Snap SDK
// 4. Verify MIDTRANS_CLIENT_KEY is loaded
console.log('Client Key:', window.MIDTRANS_CLIENT_KEY);
```

### "Webhook not received"
- Verify notification URL in Midtrans dashboard matches backend
- Check backend logs for incoming webhook requests
- Ensure ngrok tunnel is active and URL is updated

---

## 📈 How to Monitor

### Daily Checks
```sql
-- Check for pending payments (waiting for confirmation)
SELECT COUNT(*) as pending FROM payments WHERE status = 'pending' AND created_at > DATE_SUB(NOW(), INTERVAL 1 DAY);

-- Check success rate today
SELECT 
  SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) as successful,
  SUM(CASE WHEN status = 'expired' THEN 1 ELSE 0 END) as expired,
  SUM(CASE WHEN status = 'failed' THEN 1 ELSE 0 END) as failed
FROM payments 
WHERE created_at > DATE_SUB(NOW(), INTERVAL 1 DAY);
```

### Weekly Report
```sql
-- Payment summary by method
SELECT payment_method, COUNT(*) as count, SUM(amount) as total
FROM payments
WHERE created_at > DATE_SUB(NOW(), INTERVAL 7 DAY)
GROUP BY payment_method;

-- Status breakdown
SELECT status, COUNT(*) as count
FROM payments
WHERE created_at > DATE_SUB(NOW(), INTERVAL 7 DAY)
GROUP BY status;
```

---

## 🎓 Understanding Payment Statuses

| Status | When | Order Effect | User Sees |
|--------|------|--------------|-----------|
| **pending** | Waiting for payment | Still "pending" | Snap popup open |
| **paid** | Payment succeeded | Changes to "scheduled" | ✅ Success message, email |
| **expired** | 15 min passed, no payment | Stays "pending" | ⚠️ Try again message |
| **failed** | User rejected payment | Stays "pending" | ❌ Try again message |

---

## 🔐 Security Notes

1. **Server Key**: Never expose in frontend (✅ Only in backend .env)
2. **Client Key**: Safe to expose (✅ Used in frontend for Snap)
3. **Signature**: Verify webhook comes from Midtrans
4. **Database**: payment_status is source of truth
5. **Webhook**: Always validate transaction_id before updating

---

## 📞 Support

If payment not working:
1. Check backend logs: `npm start`
2. Run test: `node test-payment-flow.js`
3. Check .env has Midtrans keys
4. Check payments table has recent records
5. Verify order status changes after payment

---

**Ready to accept payments! 💳**

Test now or go to production with confidence. ✨
