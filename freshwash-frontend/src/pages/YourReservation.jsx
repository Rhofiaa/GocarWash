import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import MainLayout from "../layouts/MainLayout";
import { motion } from "framer-motion";
import { CheckCircle, Clock, AlertCircle, CreditCard, RefreshCw } from "lucide-react";
import { MIDTRANS_CLIENT_KEY } from "../config/midtrans";

// Helper function untuk format tanggal - menghindari timezone issue
const formatDateFromString = (dateString) => {
  if (!dateString) return "N/A";
  const [year, month, day] = dateString.split('-');
  return new Date(parseInt(year), parseInt(month) - 1, parseInt(day)).toLocaleDateString("id-ID");
};

const YourReservation = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState({});
  const [processingPayment, setProcessingPayment] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // Function untuk refresh payment status secara aggressive
  const refreshPaymentStatus = async () => {
    setRefreshing(true);
    try {
      // Fetch reservations terbaru dengan cache busting
      const response = await axios.get(`http://localhost:3000/api/user/reservations?t=${Date.now()}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (Array.isArray(response.data)) {
        // Urutkan dari reservasi terbaru ke terakhir (paling atas adalah terbaru)
        const sorted = [...response.data].sort((a, b) => {
          return new Date(b.createdAt) - new Date(a.createdAt);
        });
        setReservations(sorted);
        
        // Fetch payment status untuk setiap reservasi dengan cache busting
        const paymentStatusMap = {};
        for (const reservation of response.data) {
          try {
            const paymentRes = await axios.get(
              `http://localhost:3000/api/payments/status/reservation/${reservation.id}?t=${Date.now()}`,
              {
                headers: {
                  Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
              }
            );
            paymentStatusMap[reservation.id] = paymentRes.data;
          } catch (err) {
            console.log("Payment status not found for reservation:", reservation.id);
            paymentStatusMap[reservation.id] = null;
          }
        }
        setPaymentStatus(paymentStatusMap);
      }
    } catch (error) {
      console.error("Error refreshing payment status:", error);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/user/reservations?t=${Date.now()}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        if (Array.isArray(response.data)) {
          // Urutkan dari reservasi terbaru ke terakhir (paling atas adalah terbaru)
          const sorted = [...response.data].sort((a, b) => {
            return new Date(b.createdAt) - new Date(a.createdAt);
          });
          setReservations(sorted);
          
          // Fetch payment status untuk setiap reservasi dengan cache busting
          const paymentStatusMap = {};
          for (const reservation of response.data) {
            try {
              const paymentRes = await axios.get(
                `http://localhost:3000/api/payments/status/reservation/${reservation.id}?t=${Date.now()}`,
                {
                  headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                  },
                }
              );
              paymentStatusMap[reservation.id] = paymentRes.data;
            } catch (err) {
              console.log("Payment status not found for reservation:", reservation.id);
              paymentStatusMap[reservation.id] = null;
            }
          }
          setPaymentStatus(paymentStatusMap);
        } else {
          setReservations([]);
        }
        setLoading(false);
      } catch (error) {
        setError("Gagal memuat data reservasi");
        setLoading(false);
      }
    };

    fetchReservations();

    // Auto-polling setiap 1 detik untuk cek status pembayaran (khususnya Midtrans)
    const pollingInterval = setInterval(async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/user/reservations?t=${Date.now()}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        if (Array.isArray(response.data)) {
          const sorted = [...response.data].sort((a, b) => {
            return new Date(b.createdAt) - new Date(a.createdAt);
          });
          setReservations(sorted);

          // Fetch payment status untuk reservasi yang masih pending
          const paymentStatusMap = {};
          for (const reservation of response.data) {
            try {
              const paymentRes = await axios.get(
                `http://localhost:3000/api/payments/status/reservation/${reservation.id}?t=${Date.now()}`,
                {
                  headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                  },
                }
              );
              paymentStatusMap[reservation.id] = paymentRes.data;
            } catch (err) {
              paymentStatusMap[reservation.id] = null;
            }
          }
          setPaymentStatus(paymentStatusMap);
        }
      } catch (error) {
        console.log("Error during polling:", error);
      }
    }, 1000); // Poll setiap 1 detik

    return () => clearInterval(pollingInterval);
  }, []);

  const getPaymentStatusBadge = (status) => {
    switch (status) {
      case "paid":
        return (
          <div className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
            <CheckCircle className="w-4 h-4" />
            ✓ Lunas
          </div>
        );
      case "pending":
        return (
          <div className="flex items-center gap-2 bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
            <Clock className="w-4 h-4" />
            Belum Dibayar
          </div>
        );
      case "expired":
        return (
          <div className="flex items-center gap-2 bg-red-50 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
            <AlertCircle className="w-4 h-4" />
            Pembayaran Expired
          </div>
        );
      case "failed":
        return (
          <div className="flex items-center gap-2 bg-red-50 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
            <AlertCircle className="w-4 h-4" />
            Pembayaran Gagal
          </div>
        );
      default:
        return (
          <div className="flex items-center gap-2 bg-gray-50 text-gray-700 px-3 py-1 rounded-full text-sm font-semibold">
            <CreditCard className="w-4 h-4" />
            Belum Dibayar
          </div>
        );
    }
  };

  const getOrderStatusBadge = (status) => {
    switch (status) {
      case "scheduled":
        return (
          <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
            <CheckCircle className="w-4 h-4" />
            Terjadwal
          </div>
        );
      case "on-progress":
        return (
          <div className="flex items-center gap-2 bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold">
            <Clock className="w-4 h-4" />
            Sedang Dikerjakan
          </div>
        );
      case "completed":
        return (
          <div className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
            <CheckCircle className="w-4 h-4" />
            Selesai
          </div>
        );
      case "pending":
        return (
          <div className="flex items-center gap-2 bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
            <Clock className="w-4 h-4" />
            Menunggu Konfirmasi
          </div>
        );
      default:
        return (
          <div className="flex items-center gap-2 bg-gray-50 text-gray-700 px-3 py-1 rounded-full text-sm font-semibold">
            <AlertCircle className="w-4 h-4" />
            {status}
          </div>
        );
    }
  };

  const handleCancelReservation = async (reservationId) => {
    const result = await Swal.fire({
      title: "Apakah anda yakin?",
      text: "Tindakan ini akan membatalkan reservasi Anda.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, batalkan!",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:3000/api/user/reservations/${reservationId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        Swal.fire("Berhasil!", "Reservasi Anda telah dibatalkan.", "success");
        setReservations((prev) => prev.filter((reservation) => reservation.id !== reservationId));
      } catch (error) {
        const errorMessage = error.response?.data?.message || "Gagal membatalkan reservasi.";
        Swal.fire("Gagal", errorMessage, "error");
      }
    }
  };

  const handleCompletePayment = async (reservation) => {
    try {
      setProcessingPayment(reservation.id);

      // Buat payment token dari backend
      const paymentResponse = await axios.post(
        "http://localhost:3000/api/payments/create-token",
        { 
          order_id: reservation.id,
          order_code: reservation.order_code,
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
            
            // Tunggu lebih lama (5 detik) untuk memastikan callback dari Midtrans selesai
            await new Promise(resolve => setTimeout(resolve, 5000));

            await Swal.fire({
              icon: "success",
              title: "Pembayaran Berhasil!",
              text: "Pembayaran Anda telah dikonfirmasi. Terima kasih!",
              confirmButtonColor: "#0ea5e9",
            });

            // Polling logic untuk memastikan payment status ter-update
            let maxPollingAttempts = 10;
            let pollingCount = 0;
            let paymentStatusUpdated = false;

            while (pollingCount < maxPollingAttempts && !paymentStatusUpdated) {
              try {
                // Check payment status untuk order yang baru dibayar (dengan cache busting)
                const statusCheckResponse = await axios.get(
                  `http://localhost:3000/api/payments/status/reservation/${reservation.id}?t=${Date.now()}`,
                  {
                    headers: {
                      Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                  }
                );

                console.log(`Polling attempt ${pollingCount + 1}:`, statusCheckResponse.data);

                if (statusCheckResponse.data.payment_status === "paid") {
                  console.log("Payment status updated to 'paid'!");
                  paymentStatusUpdated = true;
                  
                  // Update payment status untuk reservation ini
                  setPaymentStatus(prev => ({
                    ...prev,
                    [reservation.id]: statusCheckResponse.data
                  }));
                  
                  // Also update reservations to reflect paid status
                  setReservations(prev => prev.map(res => 
                    res.id === reservation.id 
                      ? { ...res, status: "scheduled" }
                      : res
                  ));
                  
                  break;
                }
              } catch (err) {
                console.log("Error during polling:", err.message);
              }

              pollingCount++;
              if (pollingCount < maxPollingAttempts && !paymentStatusUpdated) {
                // Wait before next polling attempt (reduce interval sedikit)
                await new Promise(resolve => setTimeout(resolve, 1000));
              }
            }

            // Fallback: Jika polling masih tidak dapat update, coba refresh page
            if (!paymentStatusUpdated && pollingCount >= 8) {
              console.log("Polling timeout, showing refresh prompt...");
              
              await Swal.fire({
                icon: "info",
                title: "Sedang Memproses",
                text: "Payment Anda sedang diproses. Silakan refresh halaman untuk melihat status terbaru.",
                confirmButtonText: "Refresh Halaman",
                confirmButtonColor: "#0ea5e9",
                allowOutsideClick: false,
                allowEscapeKey: false
              });
              
              // Refresh halaman
              window.location.reload();
            } else if (!paymentStatusUpdated) {
              // Masih polling, tunggu sebentar lagi
              await new Promise(resolve => setTimeout(resolve, 2000));
              
              // Refresh semua data
              try {
                const response = await axios.get(`http://localhost:3000/api/user/reservations?t=${Date.now()}`, {
                  headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                  },
                });
                setReservations(response.data);

                // Fetch payment status untuk semua reservasi
                const paymentStatusMap = {};
                for (const res of response.data) {
                  try {
                    const paymentRes = await axios.get(
                      `http://localhost:3000/api/payments/status/reservation/${res.id}?t=${Date.now()}`,
                      {
                        headers: {
                          Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                      }
                    );
                    paymentStatusMap[res.id] = paymentRes.data;
                  } catch (err) {
                    console.log("Payment status not found for reservation:", res.id);
                    paymentStatusMap[res.id] = null;
                  }
                }
                setPaymentStatus(paymentStatusMap);
              } catch (err) {
                console.error("Error refreshing reservations:", err);
              }
            }

            setProcessingPayment(null);
          },
          onPending: async (result) => {
            console.log("Pembayaran pending:", result);
            setProcessingPayment(null);
            await Swal.fire({
              icon: "info",
              title: "Pembayaran Pending",
              text: "Pembayaran Anda sedang diproses. Silakan tunggu...",
              confirmButtonColor: "#f59e0b",
            });
          },
          onError: async (error) => {
            console.error("Error pembayaran:", error);
            setProcessingPayment(null);
            await Swal.fire({
              icon: "error",
              title: "Pembayaran Gagal",
              text: "Pembayaran tidak berhasil. Silakan coba lagi.",
              confirmButtonColor: "#ef4444",
            });
          },
          onClose: () => {
            console.log("Pop-up ditutup");
            setProcessingPayment(null);
          },
        });
      };
      document.body.appendChild(script);
    } catch (error) {
      console.error("Gagal memproses pembayaran:", error);
      Swal.fire({
        icon: "error",
        title: "Gagal Memproses Pembayaran",
        text: error.response?.data?.message || error.message || "Terjadi kesalahan saat memproses pembayaran.",
        confirmButtonColor: "#ef4444",
      });
      setProcessingPayment(null);
    }
  };

  // Handle loading
  if (loading) {
    return (
      <MainLayout>
        <motion.div
          className="max-w-xl mx-auto pt-6 px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}>
          <div className="max-w-xl mx-auto pt-4 px-6">
            <h2 className="text-2xl font-semibold mb-6">Reservasi Anda</h2>
            <p>Memuat data reservasi...</p>
          </div>
        </motion.div>
      </MainLayout>
    );
  }

  // Handle error
  if (error) {
    return (
      <MainLayout>
        <motion.div
          className="max-w-xl mx-auto pt-6 px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}>
          <div className="max-w-xl mx-auto pt-4 px-6">
            <h2 className="text-2xl font-semibold mb-6">Reservasi Anda</h2>
            <p className="text-red-600">{error}</p>
          </div>
        </motion.div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <motion.div
        className="max-w-xl mx-auto pt-6 px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}>
        <div className="max-w-xl mx-auto pt-4 px-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">Reservasi Anda</h2>
            <button
              onClick={refreshPaymentStatus}
              disabled={refreshing}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                refreshing
                  ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
              title="Refresh status pembayaran">
              <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
          {reservations.length === 0 ? (
            <p>Belum ada reservasi mendatang. Yuk reservasi sekarang untuk cuci mobilmu!</p>
          ) : (
            <div className="space-y-4">
              {reservations.filter(res => ['pending', 'scheduled', 'dalam_antrian'].includes(res.status)).map((reservation) => {
                const payment = paymentStatus[reservation.id];
                return (
                  <motion.div
                    key={reservation.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-6 shadow-md rounded-lg border-l-4 border-blue-500">
                    <div className="flex justify-between items-start mb-4">
                      <div className="space-y-2">
                        <p className="font-bold text-lg">
                          {reservation.servicePackage || "Layanan Cuci"}
                        </p>
                        <p className="text-sm text-gray-600">
                          <strong>ID Reservasi:</strong> {reservation.orderId || reservation.order_code}
                        </p>
                        <p className="text-sm text-gray-600">
                          <strong>Plat Kendaraan:</strong> {reservation.plateNumber || reservation.plate_number}
                        </p>
                      </div>
                      <button
                        onClick={() => handleCancelReservation(reservation.id)}
                        disabled={payment?.payment_status === "paid"}
                        className={`text-sm font-semibold ${
                          payment?.payment_status === "paid"
                            ? "text-gray-400 cursor-not-allowed"
                            : "text-red-600 hover:text-red-800 hover:underline cursor-pointer"
                        }`}
                        title={payment?.payment_status === "paid" ? "Tidak bisa dibatalkan karena sudah dibayar" : "Batalkan reservasi"}>
                        {payment?.payment_status === "paid" ? "Tidak Bisa Dibatalkan" : "Batalkan"}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 my-4 pb-4 border-b">
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Nomor Antrian</p>
                        <p className="font-semibold text-lg text-blue-600">
                          {reservation.queue_number ? `#${reservation.queue_number}` : "-"}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Ukuran Mobil</p>
                        <p className="font-semibold">{reservation.carSize || "Standar"}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Total Harga</p>
                        <p className="font-semibold text-green-600">
                          Rp {parseInt(reservation.final_price || 0).toLocaleString("id-ID")}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Tanggal & Jam</p>
                        <p className="font-semibold">
                          {formatDateFromString(reservation.orderDate)} {reservation.timeOrder}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase">Status Pesanan</p>
                        {getOrderStatusBadge(reservation.status)}
                      </div>
                    </div>

                    {/* Payment Status Section */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CreditCard className="w-5 h-5 text-blue-600" />
                          <p className="font-semibold text-gray-700">Status Pembayaran</p>
                        </div>
                        {payment ? getPaymentStatusBadge(payment.payment_status) : getPaymentStatusBadge("unpaid")}
                      </div>

                      {payment && (
                        <div className="mt-3 pt-3 border-t border-gray-200 space-y-2 text-sm">
                          {payment.transaction_id && (
                            <p className="text-gray-600">
                              <strong>Transaction ID:</strong> {payment.transaction_id.substring(0, 20)}...
                            </p>
                          )}
                          {payment.payment_method && (
                            <p className="text-gray-600">
                              <strong>Metode Pembayaran:</strong> {payment.payment_method}
                            </p>
                          )}
                          {payment.paid_at && (
                            <p className="text-gray-600">
                              <strong>Pembayaran Diterima:</strong> {new Date(payment.paid_at).toLocaleString("id-ID")}
                            </p>
                          )}
                        </div>
                      )}

                      {payment && payment.payment_status === "pending" && (
                        <button
                          onClick={() => handleCompletePayment(reservation)}
                          disabled={processingPayment === reservation.id}
                          className={`mt-3 w-full py-2 px-4 rounded-lg font-semibold text-sm ${
                            processingPayment === reservation.id
                              ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                              : "bg-blue-600 text-white hover:bg-blue-700"
                          }`}>
                          {processingPayment === reservation.id ? "Memproses..." : "Selesaikan Pembayaran"}
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>
    </MainLayout>
  );
};

export default YourReservation;
