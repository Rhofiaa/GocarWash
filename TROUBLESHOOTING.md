# 🔧 TROUBLESHOOTING GUIDE - MIDTRANS PAYMENT

## 🆘 Masalah Umum & Solusi

---

## ❌ ISSUE 1: Snap Payment Popup Tidak Muncul

### Gejala:
- Klik "Lanjutkan ke Pembayaran" tapi popup tidak tampil
- Console error mungkin muncul

### Debugging Steps:

**Step 1: Cek Console Browser**
```javascript
// Buka DevTools (F12) → Console tab
// Cari error messages seperti:
- "Failed to load resource"
- "Cannot read property 'pay' of undefined"
- "Invalid token"
```

**Step 2: Verifikasi Client Key**
```javascript
// Di browser console, ketik:
console.log(window.MIDTRANS_CLIENT_KEY)

// Harus menampilkan:
// Mid-client-4PPZwVoq1r3P_OVQ
```

**Step 3: Cek Network Tab**
```
DevTools → Network tab
- Lihat apakah script Midtrans loading dari CDN
- URL: https://app.sandbox.midtrans.com/snap/snap.js
- Status harus 200 OK
```

**Step 4: Verifikasi Token**
```javascript
// Cek apakah payment token diterima dengan benar
// Di browser console:
console.log("Payment token received")
// (atau tambahkan console.log di Reservation.jsx)
```

### Solusi:

✅ **Solusi 1: Reload Page**
```
- Tekan Ctrl+F5 (hard refresh)
- Coba lagi
```

✅ **Solusi 2: Check Internet Connection**
```
- Pastikan internet stabil
- Snap SDK perlu download dari CDN
```

✅ **Solusi 3: Verify Client Key**
```
File: freshwash-frontend/src/config/midtrans.js
Pastikan:
export const MIDTRANS_CLIENT_KEY = "Mid-client-4PPZwVoq1r3P_OVQ"
```

✅ **Solusi 4: Clear Browser Cache**
```
- Buka DevTools → Application tab
- Clear Storage / Cache
- Reload page
```

---

## ❌ ISSUE 2: "Order tidak ditemukan" Error

### Gejala:
- Error message: "Order tidak ditemukan"
- Atau status 404 saat request payment token

### Debugging Steps:

**Step 1: Verifikasi Order Dibuat**
```sql
-- Query database
SELECT * FROM orders 
WHERE user_id = <your_user_id>
ORDER BY created_at DESC 
LIMIT 5

-- Pastikan order terbaru ada di list
```

**Step 2: Cek Backend Logs**
```
Terminal backend akan menampilkan:
- "Reservasi berhasil"
- Order ID yang ter-create
```

**Step 3: Verifikasi Order ID**
```javascript
// Di Reservation.jsx, console log order_id:
console.log("Order created with ID:", orderId)
// Harus ada nomor (misal: 123)
```

### Solusi:

✅ **Solusi 1: Ulangi Reservasi**
```
- Pastikan form terisi dengan benar
- Klik submit
- Tunggu hingga order ter-create
```

✅ **Solusi 2: Restart Backend**
```powershell
# Di terminal backend:
Ctrl+C (stop server)
npm start (restart)
```

✅ **Solusi 3: Check Database Connection**
```
Di backend logs, lihat:
- Connection successful atau ada error
- Query execution
```

---

## ❌ ISSUE 3: Payment Failed / Declined

### Gejala:
- Pembayaran ditolak
- Error "Payment Declined"

### Debugging Steps:

**Step 1: Gunakan Test Card yang Benar**
```
Card: 4811 1111 1111 1114
Exp: 12/25
CVV: 123

❌ JANGAN gunakan:
- Real credit card
- Card dengan balance 0
- Expired card
```

**Step 2: Cek Midtrans Dashboard**
```
1. Login ke Midtrans Sandbox
2. Cari transaction terbaru
3. Lihat failure reason
```

**Step 3: Try Different Payment Method**
```
- Di Snap popup, cek payment methods lain
- Coba e-wallet (GCash, OVO, Dana)
- Atau bank transfer
```

### Solusi:

✅ **Solusi 1: Use Test Card for APPROVAL**
```
Klik "APPROVE" button di payment flow
Bukan "CHALLENGE" atau "DENY"
```

✅ **Solusi 2: Check Card Details**
```
- Card number: 4811 1111 1111 1114 (exact)
- Expiry: 12/25 (format MM/YY)
- CVV: 123 (any 3 digits)
- Any OTP works
```

✅ **Solusi 3: Try E-Wallet Payment**
```
Di Snap popup pilih e-wallet
Simulasi payment akan muncul
```

---

## ❌ ISSUE 4: Webhook Notification Tidak Diterima

### Gejala:
- Order dibayar tapi status tidak update ke "paid"
- `payment_status` masih "pending"

### Debugging Steps:

**Step 1: Cek Notification URL**
```
Midtrans Dashboard → Settings → Notification URL

Harus:
https://rawboned-prodigious-theda.ngrok-free.dev/api/payments/notification
```

**Step 2: Verifikasi Ngrok Tunnel Active**
```powershell
# Terminal ngrok harus menampilkan:
ngrok by @inconshreveable

Forwarding    https://rawboned-prodigious-theda.ngrok-free.dev -> http://localhost:3000
Status                 online

# Jika offline/error, restart ngrok
```

**Step 3: Cek Backend Logs**
```
Terminal backend harus menampilkan:
- "Notifikasi diterima"
- Order status update logs
- Atau error details
```

**Step 4: Monitor Network**
```
Di Postman atau Network tool:
- POST /api/payments/notification harus tercatat
- Status harus 200 OK
```

### Solusi:

✅ **Solusi 1: Restart Ngrok Tunnel**
```
1. Close ngrok terminal
2. Start ngrok lagi:
   ngrok http 3000
3. Copy new URL
4. Update di Midtrans Dashboard
```

✅ **Solusi 2: Verify Notification URL**
```
Midtrans Settings:
1. Dashboard → Settings
2. Notification URL
3. Pastikan URL benar & active
4. Test dengan "Send Test Notification"
```

✅ **Solusi 3: Restart Backend**
```powershell
# Di terminal backend:
Ctrl+C
npm start
```

✅ **Solusi 4: Manual Update untuk Testing**
```sql
-- Jika webhook gagal, update manual untuk testing:
UPDATE orders 
SET payment_status = 'paid', status = 'scheduled'
WHERE order_id = 123

-- Tapi ini HANYA untuk testing! Production harus via webhook.
```

---

## ❌ ISSUE 5: Email Konfirmasi Tidak Dikirim

### Gejala:
- Pembayaran sukses tapi email tidak terima
- Harus cek spam folder

### Debugging Steps:

**Step 1: Cek EmailJS Configuration**
```javascript
File: Reservation.jsx (line ~165)

Pastikan values benar:
- Service ID: service_9u7kwqj
- Template ID: template_gy6uqus
- Public Key: n8aK1J1r5ua2E9u5f
```

**Step 2: Verifikasi Email Address**
```javascript
// Email yang menerima adalah email dari:
formData.email  // Email user yang login
```

**Step 3: Cek Browser Console**
```javascript
// Open DevTools → Console
// Lihat email sending log
// Harus ada console.log dari emailjs
```

**Step 4: Cek Spam Folder**
```
Gmail: Masuk ke Spam tab
Outlook: Cek Junk folder
```

### Solusi:

✅ **Solusi 1: Verify EmailJS Setup**
```javascript
// Di browser console, test:
console.log(window.emailjs)
// Harus ada object emailjs
```

✅ **Solusi 2: Re-send Email**
```
- Cek email di spam folder
- Jika tidak ada, buat reservasi baru
- Email akan dikirim lagi
```

✅ **Solusi 3: Update Email Recipient**
```javascript
// Pastikan email user correct:
const emailPayload = {
  user_email: formData.email,  // user email
  ...
}
```

✅ **Solusi 4: Test Email Service**
```
Login ke EmailJS dashboard
Cek recent activity & logs
```

---

## ❌ ISSUE 6: Order Status Tidak Update ke "scheduled"

### Gejala:
- Pembayaran berhasil
- Tapi status order masih "pending"
- Atau tidak tersedia di halaman reservasi

### Debugging Steps:

**Step 1: Cek Database**
```sql
SELECT order_id, status, payment_status, transaction_id
FROM orders
WHERE order_id = 123

-- Lihat apakah status berubah atau tidak
```

**Step 2: Cek Backend Logs**
```
Terminal backend → cari "Order status updated"
Harus ada update logs

Atau error logs jika ada masalah
```

**Step 3: Wait for Webhook**
```
Webhook bukan instant
Tunggu 5-10 detik setelah pembayaran
Baru cek status
```

### Solusi:

✅ **Solusi 1: Wait & Refresh**
```
- Tunggu 10 detik setelah pembayaran
- Reload halaman
- Cek status di database lagi
```

✅ **Solusi 2: Manual Update untuk Testing**
```sql
-- Jika webhook gagal, update manual:
UPDATE orders 
SET status = 'scheduled', payment_status = 'paid'
WHERE order_id = 123
```

✅ **Solusi 3: Check Notification URL**
```
- Verifikasi notification URL di Midtrans
- Pastikan ngrok tunnel active
- Restart backend jika perlu
```

---

## ❌ ISSUE 7: Redirect ke /your-reservation Tidak Terjadi

### Gejala:
- Pembayaran sukses tapi tidak pindah halaman
- Masih di halaman reservation

### Debugging Steps:

**Step 1: Cek Browser Console**
```javascript
// DevTools → Console
// Cari error related ke navigation
// Atau redirect logs
```

**Step 2: Verifikasi Route Exists**
```javascript
// File: src/routes/router.jsx
// Pastikan route /your-reservation ada
```

**Step 3: Cek Timeout**
```javascript
// Di handleSubmit, ada delay 1500ms sebelum redirect
// Tunggu hingga selesai
```

### Solusi:

✅ **Solusi 1: Manual Navigate**
```
- Klik menu "Your Reservations" / "Reservasi Anda"
- Atau manual URL: http://localhost:5173/your-reservation
```

✅ **Solusi 2: Restart Frontend**
```powershell
# Di terminal frontend:
Ctrl+C
npm run dev
```

✅ **Solusi 3: Check Router Config**
```javascript
// File: src/routes/router.jsx
// Pastikan:
{
  path: '/your-reservation',
  element: <YourReservation />
}
```

---

## ✅ VERIFICATION CHECKLIST

Sebelum testing, pastikan:

- [ ] Backend running: `http://localhost:3000`
- [ ] Frontend running: `http://localhost:5173`
- [ ] Database connected & orders table accessible
- [ ] Ngrok tunnel active & URL updated in Midtrans
- [ ] .env file contains correct Midtrans keys
- [ ] midtrans-client package installed
- [ ] EmailJS configured correctly
- [ ] No console errors in browser

---

## 🆘 Jika Masih Bermasalah

### Debug Mode:
```javascript
// Tambahkan di Reservation.jsx untuk verbose logging:
console.log("Step 1: Form submitted")
console.log("Step 2: Order created", response.data)
console.log("Step 3: Payment token received", paymentResponse.data)
console.log("Step 4: Snap loaded", window.snap)
console.log("Step 5: Payment completed", result)
```

### Check Logs:
1. **Backend Terminal** - API logs
2. **Frontend Console** - Client logs
3. **Database** - Check actual data
4. **Midtrans Dashboard** - Transaction history
5. **Ngrok Terminal** - Webhook calls

### File Locations:
```
Backend: d:\Freshwash_Gocar\Gocarwash\Gocar_Wash\freshwash-backend
Frontend: d:\Freshwash_Gocar\Gocarwash\Gocar_Wash\freshwash-frontend

Key Files:
- Backend: controllers/paymentController.js
- Backend: routes/paymentRoutes.js
- Frontend: pages/Reservation.jsx
- Frontend: config/midtrans.js
- Backend: .env (Midtrans keys)
```

---

## 📞 Quick Reference

| Problem | Quick Fix |
|---------|-----------|
| Snap not showing | Hard refresh (Ctrl+F5) |
| Order not created | Restart backend |
| Payment failed | Use test card 4811... |
| Status not updated | Wait 10 sec & refresh |
| Email not sent | Check spam folder |
| Webhook not received | Check ngrok tunnel |
| Redirect not working | Manual navigate |

---

**Still stuck?** Check the detailed logs and search for error keywords!
