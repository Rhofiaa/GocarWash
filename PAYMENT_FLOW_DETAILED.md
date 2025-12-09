# 🔄 PAYMENT FLOW - DETAILED EXPLANATION

## Alur Pembayaran Step-by-Step

### 📋 STEP 1: User Isi Form Reservasi
**File**: `freshwash-frontend/src/pages/Reservation.jsx`

```javascript
// User mengisi:
formData = {
  name: "John Doe",
  email: "john@example.com",
  plateNumber: "B 1234 ABC",
  date: "2025-12-15",
  time: "10:00",
  serviceId: 1,
  carSize: "Sedan",
  price: 150000
}
```

---

### 🔘 STEP 2: User Klik "Lanjutkan ke Pembayaran"
**Event**: `handleSubmit()` di Reservation.jsx

```javascript
// Validasi tanggal & waktu ✓
// Cek jam operasional 08:00-21:00 ✓
```

---

### 📤 STEP 3: Buat Order (CREATE RESERVATION)
**Endpoint**: `POST /api/reservations`

```javascript
Request Body:
{
  name: "John Doe",
  plateNumber: "B 1234 ABC",
  orderDate: "2025-12-15",
  timeOrder: "10:00",
  serviceId: 1,
  carSize: "Sedan",
  finalPrice: 150000
}

Headers:
{
  Authorization: "Bearer <JWT_TOKEN>"
}
```

**Backend** (`controllers/`):
```javascript
// 1. Insert ke tabel orders
INSERT INTO orders (
  user_id, customer_name, service_id, plate_number, 
  order_date, time_order, car_size, final_price, status
)

// 2. Generate order code
order_code = "FW-20251215-1000-<insertedId>"

// 3. Return
{
  order_id: 123,
  order_code: "FW-20251215-1000-123"
}
```

**Database State**:
```sql
orders:
- order_id: 123
- order_code: "FW-20251215-1000-123"
- user_id: 5
- customer_name: "John Doe"
- final_price: 150000
- status: "pending"
- payment_status: "unpaid"
- transaction_id: NULL
```

---

### 💳 STEP 4: Request Payment Token
**Endpoint**: `POST /api/payments/create-token`

```javascript
Request Body:
{
  order_id: 123
}

Headers:
{
  Authorization: "Bearer <JWT_TOKEN>"
}
```

**Backend** (`controllers/paymentController.js`):
```javascript
// 1. Ambil data order dari database
SELECT * FROM orders WHERE order_id = 123

// 2. Buat parameter untuk Midtrans Snap API
parameter = {
  transaction_details: {
    order_id: "FW-20251215-1000-123",  // unique ID
    gross_amount: 150000
  },
  customer_details: {
    first_name: "John Doe",
    email: "john@example.com",
    phone: "08123456789"
  },
  item_details: [{
    id: 123,
    name: "Layanan Cuci - B 1234 ABC",
    price: 150000,
    quantity: 1
  }]
}

// 3. Call Midtrans API
const transaction = await snap.createTransaction(parameter)

// 4. Update order dengan transaction_id
UPDATE orders 
SET transaction_id = <token>, 
    payment_status = "pending"
WHERE order_id = 123

// 5. Return token
{
  token: "eyJ...",
  redirect_url: "https://app.sandbox.midtrans.com/snap/v2/vtweb/..."
}
```

**Database State Update**:
```sql
orders:
- transaction_id: "eyJ..." (Token dari Midtrans)
- payment_status: "pending"
```

---

### 🎨 STEP 5: Tampilkan Payment Popup
**Frontend** (`Reservation.jsx`):

```javascript
// 1. Load Snap SDK dari CDN
const script = document.createElement("script")
script.src = "https://app.sandbox.midtrans.com/snap/snap.js"
script.setAttribute("data-client-key", "Mid-client-4PPZwVoq1r3P_OVQ")

// 2. Saat SDK loaded, show payment popup
window.snap.pay(token, {
  onSuccess: (result) => { /* Handle success */ },
  onPending: (result) => { /* Handle pending */ },
  onError: (error) => { /* Handle error */ },
  onClose: () => { /* User close popup */ }
})

// 3. Popup muncul ke user
```

---

### 💰 STEP 6: User Proses Pembayaran
**Midtrans Snap Popup**:

User akan melihat berbagai pilihan pembayaran:
- 💳 Kartu Kredit/Debit
- 📱 e-Wallet (GCash, OVO, Dana, dll)
- 🏦 Bank Transfer
- 💵 Online Banking

**Test Card untuk Development**:
```
Nomor: 4811 1111 1111 1114
Expiry: 12/25
CVV: 123
OTP: any number (misal 123456)

Hasil:
- APPROVE → Payment Success ✅
- CHALLENGE → Payment Pending ⏳
- DENY → Payment Failed ❌
```

---

### 🔔 STEP 7: Midtrans Kirim Webhook Notification
**Endpoint**: `POST /api/payments/notification`

```javascript
Midtrans kirim:
{
  order_id: "FW-20251215-1000-123",
  transaction_id: "123456789",
  transaction_status: "settlement", // settlement/pending/deny/expire/cancel
  transaction_time: "2025-12-08 14:30:00",
  status_code: "200",
  signature_key: "..."
}
```

**Backend** (`paymentController.js`):
```javascript
// 1. Terima webhook
POST /api/payments/notification

// 2. Cari order berdasarkan order_code
SELECT * FROM orders WHERE order_code = "FW-20251215-1000-123"

// 3. Update status berdasarkan transaction_status
if (transaction_status === "settlement") {
  // Pembayaran berhasil
  payment_status = "paid"
  order_status = "scheduled"
} else if (transaction_status === "pending") {
  // Menunggu konfirmasi
  payment_status = "pending"
} else {
  // Gagal
  payment_status = "failed"
}

// 4. Update database
UPDATE orders 
SET 
  payment_status = 'paid',
  status = 'scheduled',
  transaction_id = '123456789'
WHERE order_id = 123

// 5. Log dan response
console.log("Order updated: pending → scheduled, paid")
res.json({ message: "Notifikasi berhasil diproses" })
```

**Database State Update**:
```sql
orders:
- payment_status: "paid" ✅
- status: "scheduled"
- transaction_id: "123456789"
```

---

### ✅ STEP 8: Handle Payment Success
**Frontend** (`Reservation.jsx`):

```javascript
onSuccess: async (result) => {
  // 1. Tunggu notifikasi backend selesai (2 detik)
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // 2. Buat email payload
  emailPayload = {
    order_id: "FW-20251215-1000-123",
    to_name: "John Doe",
    user_email: "john@example.com",
    plate_number: "B 1234 ABC",
    reservation_date: "2025-12-15",
    reservation_time: "10:00",
    service_package: "Wash Premium",
    car_size: "Sedan",
    final_price: 150000,
    payment_status: "Berhasil Dibayar"
  }
  
  // 3. Kirim email
  await emailjs.send(
    "service_9u7kwqj",
    "template_gy6uqus",
    emailPayload,
    "n8aK1J1r5ua2E9u5f"
  )
  
  // 4. Tampil alert
  Swal.fire({
    icon: "success",
    title: "Pembayaran Berhasil!",
    text: `Reservasi dengan Order ID: ${orderCode} telah dikonfirmasi...`
  })
  
  // 5. Redirect ke halaman reservasi
  navigate("/your-reservation")
}
```

---

### 📧 STEP 9: Email Konfirmasi Dikirim
**Recipient**: `john@example.com`

```
Subject: Konfirmasi Reservasi FreshWash

Halo John Doe,

Terima kasih telah melakukan reservasi di FreshWash.

Detail Reservasi:
- Order ID: FW-20251215-1000-123
- Tanggal: 15 Desember 2025
- Waktu: 10:00
- Kendaraan: B 1234 ABC
- Layanan: Wash Premium (Sedan)
- Total: Rp 150.000
- Status Pembayaran: Berhasil Dibayar ✅

Mobil Anda siap dijemput pada jadwal yang telah ditetapkan.
...
```

---

### 🎉 STEP 10: User Diarahkan ke Halaman Reservasi
**Frontend**:

```javascript
// Redirect ke /your-reservation
navigate("/your-reservation")

// User akan melihat:
- List reservasi dengan status "Scheduled"
- Payment status "Paid"
- Order code
- Booking details
- Progress tracking
```

---

## 📊 Complete Data Flow Summary

```
┌─────────────────────────────────────────────────────────┐
│ USER FILLS FORM & CLICKS "LANJUTKAN KE PEMBAYARAN"     │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│ POST /api/reservations (Create Order)                   │
│ Status: pending, payment_status: unpaid                 │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│ POST /api/payments/create-token (Get Token)             │
│ payment_status: pending, transaction_id set             │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│ Show Midtrans Snap Payment Popup                         │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│ User Complete Payment (Test Card: 4811...)              │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│ Midtrans POST /api/payments/notification (Webhook)      │
│ transaction_status: "settlement"                        │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│ Backend Update Order                                     │
│ payment_status: paid, status: scheduled                 │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│ Frontend Receive Success Callback                        │
│ Send Email Confirmation                                 │
│ Show Alert: "Pembayaran Berhasil!"                     │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│ Redirect to /your-reservation                           │
│ User see "Scheduled" reservation with "Paid" status     │
└─────────────────────────────────────────────────────────┘
```

---

## 🔑 Key Variables & Values

| Variable | Value | Notes |
|----------|-------|-------|
| `order_id` | 123 | Auto-generated by database |
| `order_code` | FW-20251215-1000-123 | Unique identifier |
| `transaction_id` | eyJ... | From Midtrans |
| `payment_status` | paid/unpaid/pending/failed | Tracks payment |
| `status` | scheduled/pending/cancelled | Tracks order |
| `final_price` | 150000 | In Rupiah |
| `client_key` | Mid-client-4PPZ... | Public, for frontend |
| `server_key` | Mid-server-awlqM... | Secret, backend only |

---

## ✅ All Status Possibilities

### Payment Status Values
- `unpaid` → Order created, not paid yet
- `pending` → Payment processing
- `paid` → Payment successful ✅
- `failed` → Payment declined ❌

### Order Status Values  
- `pending` → Waiting for payment
- `scheduled` → Paid, ready for service
- `dalam_antrian` → In queue
- `sedang_dicuci` → Being washed
- `pencucian_selesai` → Wash complete
- `selesai` → Order complete
- `dibatalkan` → Cancelled

---

**This is the complete payment flow!** 🎊

Setiap langkah terintegrasi dengan Midtrans untuk memastikan pembayaran aman dan terverifikasi.
