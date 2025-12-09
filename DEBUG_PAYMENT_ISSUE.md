# 🔧 DEBUGGING MIDTRANS PAYMENT ISSUE

## Status Updates

✅ **Midtrans initialization**: FIXED (Lazy loading)
✅ **Error logging**: IMPROVED (Detailed error messages)
✅ **Backend**: Running on `http://localhost:3000`
✅ **Frontend**: Running on `http://localhost:5174`

---

## How to Debug Now

### Step 1: Open Browser DevTools
```
Press F12 in browser
Go to Console tab
```

### Step 2: Create Test Reservation
```
1. Go to http://localhost:5174 (or whatever port it shows)
2. Login
3. Fill reservation form
4. Click "Lanjutkan ke Pembayaran"
```

### Step 3: Check Console Logs
After clicking payment button, you'll see:
- Order creation logs
- Payment token request
- Any error messages

---

## What to Look For

### Successful Flow:
```
✓ Reservasi berhasil
✓ Order ID: 123
✓ Payment token received
✓ Snap popup appears
```

### Error Cases:

**Error: "Order tidak ditemukan"**
- Database query failed
- Order ID not found
- Check MySQL connection

**Error: "Payment token tidak diterima"**
- Backend /api/payments/create-token failed
- Check backend logs

**Error: "Midtrans: ..."**
- Snap SDK failed to load
- Check network tab for CDN errors
- Check client key

---

## Check Backend Logs

The backend terminal will show:
```
=== PAYMENT CREATE-TOKEN REQUEST ===
Time: ...
User: { id, email, name, phone, role }
Body: { order_id: 123 }
Auth: ✓

=== CREATE PAYMENT REQUEST ===
Order ID received: 123
Midtrans Server Key: ✓ Set
Midtrans Client Key: ✓ Set
Orders found: 1
Order data: { order_code, final_price, customer_name }
Midtrans parameter: {...}
Creating Midtrans transaction...
Transaction created successfully
Order updated with transaction_id
```

### If Error:
```
=== ERROR CREATING PAYMENT ===
Error type: ...
Error message: ...
Error stack: ...
```

---

## Common Issues & Fixes

### Issue 1: "Gagal membuat transaksi pembayaran"
**Check:**
1. Backend logs - see actual error
2. Browser console - see error details
3. Network tab - see response

**Fix:**
- If order not found: Restart backend
- If Midtrans error: Check keys in .env
- If timeout: Check internet/ngrok

### Issue 2: Snap popup not appearing
**Check:**
1. Browser console for JS errors
2. Network tab - is snap.js loaded?
3. Is token received?

**Fix:**
- Hard refresh (Ctrl+F5)
- Check client key
- Ensure internet stable

### Issue 3: Order created but payment fails
**Check:**
1. Database - does order exist?
2. Payment token response
3. Backend console output

**Fix:**
- Check order_code is valid
- Verify final_price is number
- Check Midtrans limits

---

## Test Now

1. **Backend running?**
   ```
   Open http://localhost:3000
   Should show: "FreshWash API is running"
   ```

2. **Frontend running?**
   ```
   Open http://localhost:5174 (or port shown)
   Should load app
   ```

3. **Try payment:**
   ```
   Create reservation
   Click payment button
   Check console for logs
   ```

---

## If Still Having Issues

**Collect this info:**
1. Browser console output (F12 → Console)
2. Backend terminal output
3. Network tab response (F12 → Network)
4. Error message exact text
5. Order ID if available

Then we can debug further!

---

**Updated**: December 8, 2025
**Version**: 2.0 (With improved error logging)
