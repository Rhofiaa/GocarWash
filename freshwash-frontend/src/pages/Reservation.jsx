import React, { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import emailjs from "emailjs-com";
import Swal from "sweetalert2";
import axios from "axios";
import { User, Mail, Car, Calendar, Clock, Package, Ruler, DollarSign, CheckCircle } from "lucide-react";
import { MIDTRANS_CLIENT_KEY } from "../config/midtrans";

const Reservation = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedPrice, setSelectedPrice] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    plateNumber: "",
    date: "",
    time: "",
    serviceId: "",
    carSize: "",
    price: 0,
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await axios.get("http://localhost:3000/api/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(res.data);
        setFormData((prev) => ({
          ...prev,
          name: res.data.name,
          email: res.data.email,
        }));
      } catch (err) {
        console.error("Gagal mengambil data user:", err);
      }
    };

    const fetchServices = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/reservations/services");
        setServices(res.data);
      } catch (err) {
        console.error("Gagal mengambil layanan:", err);
      }
    };

    fetchUser();
    fetchServices();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "serviceId") {
      setSelectedSize("");
      setSelectedPrice(0);
      return setFormData((prev) => ({
        ...prev,
        serviceId: value,
        carSize: "",
        price: 0,
      }));
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const showPaymentMethodDialog = async () => {
    const result = await Swal.fire({
      title: "Pilih Metode Pembayaran",
      html: `
        <div class="space-y-3">
          <p class="text-gray-600 mb-4">Silakan pilih cara Anda ingin membayar reservasi</p>
        </div>
      `,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Transfer/QRIS (Midtrans)",
      cancelButtonText: "Bayar Cash",
      confirmButtonColor: "#0ea5e9",
      cancelButtonColor: "#10b981",
      reverseButtons: true,
      allowOutsideClick: false,
      allowEscapeKey: false,
    });

    if (result.isConfirmed) {
      // User pilih Transfer/QRIS
      return "transfer";
    } else if (result.isDismissed && result.dismiss === Swal.DismissReason.cancel) {
      // User pilih Cash
      return "cash";
    }
    return null;
  };

  const cancelReservation = async (orderId, orderCode) => {
    try {
      // Delete order karena transaksi dibatalkan
      await axios.delete(`http://localhost:3000/api/user/reservations/${orderId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log("Order dihapus:", orderCode);
    } catch (err) {
      console.error("Gagal menghapus order:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validasi form dulu
    if (!formData.name || !formData.email || !formData.plateNumber || !formData.date || !formData.time || !formData.serviceId || !formData.carSize) {
      await Swal.fire({
        icon: "error",
        title: "Form Tidak Lengkap",
        text: "Silakan lengkapi semua field terlebih dahulu.",
        confirmButtonColor: "#ef4444",
      });
      return;
    }

    const now = new Date();
    const currentDate = now.toISOString().split("T")[0];
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    const selectedDate = formData.date;
    const [selectedHour, selectedMinute] = formData.time.split(":").map(Number);

    if (selectedDate < currentDate) {
      await Swal.fire({
        icon: "error",
        title: "Tanggal Tidak Valid",
        text: "Tanggal yang dipilih sudah lewat.",
        confirmButtonColor: "#ef4444",
      });
      return;
    }

    if (selectedDate === currentDate) {
      if (selectedHour < currentHour || (selectedHour === currentHour && selectedMinute < currentMinute)) {
        await Swal.fire({
          icon: "error",
          title: "Waktu Tidak Valid",
          text: "Anda tidak bisa memilih waktu yang sudah terlewat pada hari ini.",
          confirmButtonColor: "#ef4444",
        });
        return;
      }
    }

    if (selectedHour < 8 || selectedHour > 21 || (selectedHour === 21 && selectedMinute > 0)) {
      await Swal.fire({
        icon: "error",
        title: "Waktu Tidak Valid",
        text: "Waktu reservasi hanya diperbolehkan antara 08:00 hingga 21:00!",
        confirmButtonColor: "#ef4444",
      });
      return;
    }

    // BARU: Tanyakan metode pembayaran sebelum membuat order
    const paymentMethod = await showPaymentMethodDialog();
    if (!paymentMethod) {
      // User tidak pilih metode (tutup dialog)
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    try {
      // JIKA CASH: Buat order langsung dengan status pending
      if (paymentMethod === "cash") {
        const response = await axios.post(
          "http://localhost:3000/api/reservations",
          {
            name: formData.name,
            plateNumber: formData.plateNumber,
            orderDate: formData.date,
            timeOrder: formData.time,
            serviceId: formData.serviceId,
            carSize: formData.carSize,
            finalPrice: formData.price,
            userEmail: formData.email,
          },
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        const orderCode = response.data.order_code;

        await Swal.fire({
          icon: "success",
          title: "Reservasi Berhasil!",
          text: `Reservasi dengan Order ID: ${orderCode} telah dibuat. Status pembayaran: Menunggu Pembayaran Cash. Admin akan mengkonfirmasi pembayaran Anda.`,
          confirmButtonColor: "#0ea5e9",
        });

        setIsLoading(false);
        setTimeout(() => {
          navigate("/your-reservation");
        }, 1500);
        return;
      }

      // JIKA TRANSFER: Buat order dulu, baru tampilkan Midtrans
      const response = await axios.post(
        "http://localhost:3000/api/reservations",
        {
          name: formData.name,
          plateNumber: formData.plateNumber,
          orderDate: formData.date,
          timeOrder: formData.time,
          serviceId: formData.serviceId,
          carSize: formData.carSize,
          finalPrice: formData.price,
          userEmail: formData.email,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const orderId = response.data.order_id;
      const orderCode = response.data.order_code;
      const paymentResponse = await axios.post(
        "http://localhost:3000/api/payments/create-token",
        { 
          order_id: orderId,
          callback_url: `${window.location.origin}/your-reservation`
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (!paymentResponse.data || !paymentResponse.data.token) {
        throw new Error("Payment token tidak diterima dari server");
      }

      const token = paymentResponse.data.token;

      // Load Snap SDK dari CDN
      const script = document.createElement("script");
      script.src = "https://app.sandbox.midtrans.com/snap/snap.js";
      script.setAttribute("data-client-key", MIDTRANS_CLIENT_KEY);
      script.onload = () => {
        // Tampilkan Snap popup
        window.snap.pay(token, {
          onSuccess: async (result) => {
            console.log("Pembayaran berhasil:", result);
            
            const selectedService = services.find((s) => s.service_id === parseInt(formData.serviceId));

            const emailPayload = {
              order_id: orderCode,
              to_name: formData.name,
              user_email: formData.email,
              plate_number: formData.plateNumber,
              reservation_date: formData.date,
              reservation_time: formData.time,
              service_package: selectedService?.name || "",
              car_size: formData.carSize,
              final_price: formData.price,
              payment_status: "Berhasil Dibayar",
            };

            // Send email di background (non-blocking)
            emailjs.send("service_9u7kwqj", "template_gy6uqus", emailPayload, "n8aK1J1r5ua2E9u5f").catch(err => {
              console.log("Email send error (non-critical):", err);
            });

            // Langsung show success dan redirect (auto-close dalam 1 detik)
            Swal.fire({
              icon: "success",
              title: "Pembayaran Berhasil!",
              text: `Reservasi dengan Order ID: ${orderCode} telah dikonfirmasi.`,
              confirmButtonColor: "#0ea5e9",
              timer: 1000,
              timerProgressBar: true,
              allowOutsideClick: false,
              allowEscapeKey: false,
              didClose: () => {
                navigate("/your-reservation");
              }
            });
          },
          onPending: async (result) => {
            console.log("Pembayaran pending:", result);
            await Swal.fire({
              icon: "info",
              title: "Pembayaran Pending",
              text: "Pembayaran Anda sedang diproses. Silakan tunggu...",
              confirmButtonColor: "#f59e0b",
            });
          },
          onError: async (error) => {
            console.error("Error pembayaran:", error);
            await Swal.fire({
              icon: "error",
              title: "Pembayaran Gagal",
              text: "Pembayaran tidak berhasil. Silakan coba lagi.",
              confirmButtonColor: "#ef4444",
            });
          },
          onClose: async () => {
            console.log("Pop-up ditutup");
            setIsLoading(false);
            
            // Tanyakan ke user apakah ingin membatalkan atau lanjutkan pembayaran
            const result = await Swal.fire({
              icon: "warning",
              title: "Pembayaran Belum Selesai",
              text: "Anda menutup popup pembayaran tanpa menyelesaikan transaksi. Apa yang ingin Anda lakukan?",
              showCancelButton: true,
              confirmButtonText: "Cancel",
              cancelButtonText: "Lanjutkan Pembayaran",
              confirmButtonColor: "#ef4444",
              cancelButtonColor: "#0ea5e9",
              reverseButtons: true,
            });

            if (result.isConfirmed) {
              // User pilih cancel - delete order (jadi tidak ada reservasi)
              await cancelReservation(orderId, orderCode);
              await Swal.fire({
                icon: "info",
                title: "Transaksi Dibatalkan",
                text: "Reservasi tidak jadi dibuat. Silakan buat reservasi baru jika ingin melanjutkan.",
                confirmButtonColor: "#0ea5e9",
              });
              setIsLoading(false);
            } else if (result.isDismissed && result.dismiss === Swal.DismissReason.cancel) {
              // User pilih lanjutkan - tampilkan dialog metode pembayaran lagi
              const paymentMethod = await showPaymentMethodDialog();
              if (paymentMethod === "cash") {
                // Sudah order dibuat, langsung redirect
                const selectedService = services.find((s) => s.service_id === parseInt(formData.serviceId));
                await Swal.fire({
                  icon: "success",
                  title: "Reservasi Berhasil!",
                  text: `Reservasi dengan Order ID: ${orderCode} telah dibuat. Status pembayaran: Menunggu Pembayaran Cash. Admin akan mengkonfirmasi pembayaran Anda.`,
                  confirmButtonColor: "#0ea5e9",
                });
                setTimeout(() => {
                  navigate("/your-reservation");
                }, 1500);
              } else if (paymentMethod === "transfer") {
                // Tampilkan Midtrans lagi
                const script = document.createElement("script");
                script.src = "https://app.sandbox.midtrans.com/snap/snap.js";
                script.setAttribute("data-client-key", MIDTRANS_CLIENT_KEY);
                script.onload = () => {
                  window.snap.pay(token, {
                    onSuccess: async (result) => {
                      console.log("Pembayaran berhasil:", result);
                      await new Promise(resolve => setTimeout(resolve, 2000));
                      const selectedService = services.find((s) => s.service_id === parseInt(formData.serviceId));
                      const emailPayload = {
                        order_id: orderCode,
                        to_name: formData.name,
                        user_email: formData.email,
                        plate_number: formData.plateNumber,
                        reservation_date: formData.date,
                        reservation_time: formData.time,
                        service_package: selectedService?.name || "",
                        car_size: formData.carSize,
                        final_price: formData.price,
                        payment_status: "Berhasil Dibayar",
                      };
                      await emailjs.send("service_9u7kwqj", "template_gy6uqus", emailPayload, "n8aK1J1r5ua2E9u5f");
                      await Swal.fire({
                        icon: "success",
                        title: "Pembayaran Berhasil!",
                        text: `Reservasi dengan Order ID: ${orderCode} telah dikonfirmasi. Silakan cek email Anda untuk detail lebih lanjut.`,
                        confirmButtonColor: "#0ea5e9",
                      });
                      setTimeout(() => {
                        navigate("/your-reservation");
                      }, 1500);
                    },
                    onPending: async (result) => {
                      console.log("Pembayaran pending:", result);
                      await Swal.fire({
                        icon: "info",
                        title: "Pembayaran Pending",
                        text: "Pembayaran Anda sedang diproses. Silakan tunggu...",
                        confirmButtonColor: "#f59e0b",
                      });
                    },
                    onError: async (error) => {
                      console.error("Error pembayaran:", error);
                      await Swal.fire({
                        icon: "error",
                        title: "Pembayaran Gagal",
                        text: "Pembayaran tidak berhasil. Silakan coba lagi.",
                        confirmButtonColor: "#ef4444",
                      });
                    },
                    onClose: async () => {
                      // Recursive call - tanya lagi
                      await Swal.fire({
                        icon: "warning",
                        title: "Pembayaran Belum Selesai",
                        text: "Apa yang ingin Anda lakukan?",
                        showCancelButton: true,
                        confirmButtonText: "Cancel",
                        cancelButtonText: "Coba Lagi",
                        confirmButtonColor: "#ef4444",
                        cancelButtonColor: "#0ea5e9",
                        reverseButtons: true,
                      }).then(async (res) => {
                        if (res.isConfirmed) {
                          await cancelReservation(orderId, orderCode);
                          await Swal.fire({
                            icon: "info",
                            title: "Transaksi Dibatalkan",
                            text: "Reservasi tidak jadi dibuat.",
                            confirmButtonColor: "#0ea5e9",
                          });
                        }
                        // Else: biarkan user coba lagi
                      });
                    },
                  });
                };
                document.body.appendChild(script);
              }
            }
          },
        });
      };
      document.body.appendChild(script);
    } catch (error) {
      console.error("Gagal memproses reservasi:", error);
      
      // Log detailed error information
      let errorMessage = "Terjadi kesalahan saat memproses reservasi.";
      if (error.response) {
        console.error("Response status:", error.response.status);
        console.error("Response data:", error.response.data);
        errorMessage = error.response.data?.message || error.response.data?.error || errorMessage;
      } else if (error.request) {
        console.error("No response received:", error.request);
        errorMessage = "Tidak ada respons dari server. Pastikan backend running.";
      } else {
        console.error("Error message:", error.message);
        errorMessage = error.message;
      }
      
      setIsLoading(false);
      await Swal.fire({
        icon: "error",
        title: "Reservasi Gagal",
        text: errorMessage,
        confirmButtonColor: "#ef4444",
      });
    }
  };

  return (
    <MainLayout>
      <section className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 py-8 px-4">
        <div className="container mx-auto max-w-3xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-6">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white px-6 py-3 rounded-2xl shadow-xl mb-4">
              <CheckCircle className="w-6 h-6" />
              <h2 className="text-2xl font-bold">Formulir Reservasi</h2>
            </div>
            <p className="text-gray-600">Lengkapi data untuk reservasi layanan cuci kendaraan Anda</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Nama */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-gray-800 focus:ring-0 transition"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  disabled
                  className="w-full border-2 border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-gray-500 cursor-not-allowed"
                  required
                />
              </div>

              {/* Plat Nomor */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Car className="w-4 h-4 inline mr-2" />
                  Plat Nomor Kendaraan
                </label>
                <input
                  type="text"
                  name="plateNumber"
                  value={formData.plateNumber}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      plateNumber: e.target.value.toUpperCase(),
                    }))
                  }
                  placeholder="Contoh: B 1234 ABC"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-gray-800 focus:ring-0 transition uppercase"
                  required
                />
              </div>

              {/* Tanggal & Waktu - Grid 2 kolom */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Calendar className="w-4 h-4 inline mr-2" />
                    Tanggal Reservasi
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-gray-800 focus:ring-0 transition"
                    required
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Clock className="w-4 h-4 inline mr-2" />
                    Waktu Reservasi
                  </label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-gray-800 focus:ring-0 transition"
                    required
                  />
                </div>
              </div>

              {/* Info Waktu Operasional */}
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
                <p className="text-sm text-blue-700">
                  <Clock className="w-4 h-4 inline mr-2" />
                  Waktu operasional: <strong>08:00 - 21:00</strong>
                </p>
              </div>

              {/* Pilih Layanan */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Package className="w-4 h-4 inline mr-2" />
                  Pilih Paket Layanan
                </label>
                <select
                  name="serviceId"
                  value={formData.serviceId}
                  onChange={handleChange}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-gray-800 focus:ring-0 transition"
                  required>
                  <option value="" disabled>
                    --- Pilih Layanan ---
                  </option>
                  {services.map((service) => (
                    <option key={service.service_id} value={service.service_id}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Ukuran Mobil */}
              {formData.serviceId && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  transition={{ duration: 0.3 }}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Ruler className="w-4 h-4 inline mr-2" />
                    Ukuran Kendaraan
                  </label>
                  <select
                    value={selectedSize}
                    onChange={(e) => {
                      const size = e.target.value;
                      const selectedService = services.find((s) => s.service_id === parseInt(formData.serviceId));
                      const sizeData = selectedService.sizes.find((sz) => sz.size === size);

                      setSelectedSize(size);
                      setSelectedPrice(sizeData.price);

                      setFormData((prev) => ({
                        ...prev,
                        carSize: size,
                        price: sizeData.price,
                      }));
                    }}
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-gray-800 focus:ring-0 transition"
                    required>
                    <option value="" disabled>
                      --- Pilih Ukuran Kendaraan ---
                    </option>
                    {services
                      .find((s) => s.service_id === parseInt(formData.serviceId))
                      ?.sizes?.map((sz, i) => (
                        <option key={i} value={sz.size}>
                          {sz.size} — Rp {Number(sz.price).toLocaleString("id-ID")}
                        </option>
                      ))}
                  </select>
                </motion.div>
              )}

              {/* Harga */}
              {selectedPrice > 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <DollarSign className="w-4 h-4 inline mr-2" />
                    Total Harga
                  </label>
                  <p className="text-3xl font-bold text-green-700">
                    Rp {Number(selectedPrice).toLocaleString("id-ID")}
                  </p>
                </motion.div>
              )}

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className={`w-full bg-gradient-to-r from-gray-800 to-gray-900 text-white font-semibold px-6 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 ${
                    isLoading ? "opacity-50 cursor-not-allowed" : "hover:scale-[1.02]"
                  }`}
                  disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Memproses...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      <span>Lanjutkan ke Pembayaran</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Reservation;
