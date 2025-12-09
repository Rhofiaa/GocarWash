import React, { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import axios from "axios";
import { CheckCircle, XCircle } from "lucide-react";

// Helper function untuk parse tanggal dengan benar (avoid timezone shift)
const formatDateFromString = (dateString) => {
  if (!dateString) return "-";
  const parts = dateString.split("-");
  if (parts.length !== 3) return dateString;
  const [year, month, day] = parts;
  const date = new Date(year, parseInt(month) - 1, day);
  return date.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
};

const History = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          `http://localhost:3000/api/user/reservations?t=${Date.now()}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        // Filter hanya selesai dan dibatalkan
        const history = response.data
          .filter(res => ['selesai', 'dibatalkan'].includes(res.status))
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setReservations(history);
      } catch (err) {
        console.error("Gagal memuat riwayat reservasi:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const handleReview = (reservationId) => {
    Swal.fire({
      title: "Berikan Review Anda",
      html: `
        <style>
          .star {
            font-size: 30px;
            cursor: pointer;
            color: gray;
          }
          .star.selected,
          .star:hover,
          .star.hovered {
            color: gold;
          }
        </style>
        <div id="star-rating">
          ${[1, 2, 3, 4, 5]
            .map((i) => `<span class="star" data-value="${i}">☆</span>`)
            .join("")}
        </div>
        <textarea id="comment" class="swal2-textarea" placeholder="Komentar Anda..."></textarea>
      `,
      didOpen: () => {
        const stars = Swal.getPopup().querySelectorAll(".star");
        let selectedRating = 0;

        stars.forEach((star, index) => {
          star.addEventListener("mouseover", () => {
            stars.forEach((s, i) => {
              s.classList.toggle("hovered", i <= index);
            });
          });

          star.addEventListener("mouseout", () => {
            stars.forEach((s) => s.classList.remove("hovered"));
          });

          star.addEventListener("click", () => {
            selectedRating = index + 1;
            stars.forEach((s, i) => {
              s.classList.toggle("selected", i < selectedRating);
              s.textContent = i < selectedRating ? "★" : "☆";
            });
            Swal.getPopup().dataset.rating = selectedRating;
          });
        });
      },
      preConfirm: () => {
        const rating = Swal.getPopup().dataset.rating;
        const comment = document.getElementById("comment").value;
        if (!rating) {
          Swal.showValidationMessage("Silakan beri rating terlebih dahulu.");
          return false;
        }
        return { rating, comment };
      },
      showCancelButton: true,
      confirmButtonText: "Kirim",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const { rating, comment } = result.value;
        try {
          const token = localStorage.getItem("token");
          await axios.post(
            `http://localhost:3000/api/user/reviews`,
            {
              reservation_id: reservationId,
              rating,
              comment,
            },
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          Swal.fire("Berhasil!", "Review Anda telah disimpan.", "success");
          setReservations((prev) =>
            prev.map((res) =>
              res.id === reservationId ? { ...res, hasReviewed: true } : res
            )
          );
        } catch (err) {
          Swal.fire("Gagal", "Terjadi kesalahan saat menyimpan review.", "error");
        }
      }
    });
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="max-w-4xl mx-auto py-10 px-4">
          <h2 className="text-2xl font-bold mb-6">Riwayat Reservasi</h2>
          <p>Memuat riwayat...</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <motion.div
        className="max-w-4xl mx-auto py-10 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}>
        <h2 className="text-2xl font-bold mb-6">Riwayat Reservasi</h2>

        {reservations.length === 0 ? (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
            <p className="text-gray-600">Belum ada riwayat reservasi</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {reservations.map((reservation) => (
              <motion.div
                key={reservation.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`border-2 rounded-lg p-6 ${
                  reservation.status === "selesai"
                    ? "bg-green-50 border-green-200"
                    : "bg-red-50 border-red-200"
                }`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {reservation.status === "selesai" ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600" />
                      )}
                      <span className={`font-semibold ${
                        reservation.status === "selesai"
                          ? "text-green-700"
                          : "text-red-700"
                      }`}>
                        {reservation.status === "selesai" ? "Selesai" : "Dibatalkan"}
                      </span>
                    </div>
                    <p className="text-sm opacity-75">ID: {reservation.orderId || `FW-${reservation.id}`}</p>
                    <p className="text-sm font-semibold text-blue-600 mt-1">No Antrian: #{reservation.queue_number || "-"}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-semibold opacity-75">Plat Kendaraan</p>
                    <p className="font-mono">{reservation.plate_number}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold opacity-75">Jenis Layanan</p>
                    <p>{reservation.servicePackage}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold opacity-75">Tanggal Reservasi</p>
                    <p>{formatDateFromString(reservation.order_date)}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold opacity-75">Harga</p>
                    <p className="font-semibold">Rp {parseInt(reservation.final_price).toLocaleString('id-ID')}</p>
                  </div>
                </div>

                {reservation.status === "selesai" && (
                  <button
                    onClick={() => handleReview(reservation.id)}
                    className="mt-4 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition">
                    Beri Review
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </MainLayout>
  );
};

export default History;
