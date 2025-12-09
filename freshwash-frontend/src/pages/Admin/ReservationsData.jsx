import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { Search, ArrowUpDown, Trash2, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

// Helper function untuk parse tanggal dengan benar (avoid timezone shift)
const formatDateFromString = (dateString) => {
  if (!dateString) return "-";
  // Parse YYYY-MM-DD format tanpa JavaScript Date timezone interpretation
  const parts = dateString.split("-");
  if (parts.length !== 3) return dateString;
  const [year, month, day] = parts;
  const date = new Date(year, parseInt(month) - 1, day);
  return date.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
};

// Helper function untuk format payment status badge
const getPaymentStatusBadge = (status) => {
  if (!status) {
    return <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700">Belum Dibayar</span>;
  }
  if (status === "paid" || status === "settlement") {
    return <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 font-semibold">✓ Dibayar</span>;
  }
  if (status === "pending") {
    return <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-700">Belum Dibayar</span>;
  }
  return <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700">{status}</span>;
};

const ReservationsData = () => {
  const [reservationList, setReservationList] = useState([]);
  const [sortOption, setSortOption] = useState("id-desc");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/admin/reservations",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        setReservationList(response.data);
      } catch (error) {
        console.error("Gagal mengambil data reservasi:", error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Gagal mengambil data reservasi.",
        });
      }
    };

    fetchReservations();
  }, []);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Apakah Anda yakin ingin menghapus reservasi ini?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Ya, hapus!",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(
          `http://localhost:3000/api/admin/reservations/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        setReservationList((prev) => prev.filter((res) => res.id !== id));
        Swal.fire({
          icon: "success",
          title: "Deleted!",
          text: "Reservasi berhasil dihapus.",
          timer: 2000,
          showConfirmButton: false,
        });
      } catch (error) {
        console.error("Gagal menghapus reservasi:", error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Gagal menghapus reservasi.",
        });
      }
    }
  };

  const handleConfirmCashPayment = async (id) => {
    const result = await Swal.fire({
      title: "Konfirmasi Pembayaran Cash",
      text: "Apakah pembayaran cash sudah diterima dari customer?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#10b981",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Ya, sudah dibayar",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      try {
        const response = await axios.post(
          `http://localhost:3000/api/payments/confirm-cash-payment/${id}`,
          {},
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        // Update UI
        setReservationList((prev) =>
          prev.map((res) =>
            res.id === id
              ? { ...res, payment_status: "paid", status: "scheduled" }
              : res
          )
        );

        Swal.fire({
          icon: "success",
          title: "Pembayaran Dikonfirmasi!",
          text: "Status pembayaran telah diubah menjadi Lunas.",
          timer: 2000,
          showConfirmButton: false,
        });
      } catch (error) {
        console.error("Gagal mengkonfirmasi pembayaran cash:", error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: error.response?.data?.message || "Gagal mengkonfirmasi pembayaran.",
        });
      }
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await axios.patch(
        `http://localhost:3000/api/admin/reservations/${id}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setReservationList((prev) =>
        prev.map((res) => (res.id === id ? { ...res, status } : res))
      );
      Swal.fire({
        icon: "success",
        title: "Updated!",
        text: `Status reservasi berhasil diubah menjadi "${status}".`,
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Gagal memperbarui status:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Gagal memperbarui status reservasi.",
      });
    }
  };

  const filteredReservations = [...reservationList].filter((res) => {
    const keyword = searchQuery.toLowerCase();
    return (
      res.name.toLowerCase().includes(keyword) ||
      res.phone_number.toLowerCase().includes(keyword) ||
      res.plate.toLowerCase().includes(keyword)
    );
  });

  const sortedReservations = filteredReservations.sort((a, b) => {
    switch (sortOption) {
      case "id-asc":
        return a.id - b.id;
      case "id-desc":
        return b.id - a.id;
      case "date-asc":
        return a.order_date.localeCompare(b.order_date);
      case "date-desc":
        return b.order_date.localeCompare(a.order_date);
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6">
          <Link to="/admin" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4 transition">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Kembali ke Dashboard</span>
          </Link>
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800">Data Reservasi</h2>
            <p className="text-sm text-gray-600 mt-1">Pantau dan kelola semua reservasi pelanggan</p>
          </div>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-4 mb-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex items-center gap-2 flex-1">
              <ArrowUpDown className="w-5 h-5 text-gray-400" />
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="flex-1 border-2 border-gray-200 rounded-xl px-3 py-2 focus:border-gray-800 focus:ring-0 transition">
                <option value="id-desc">ID - Terbaru</option>
                <option value="id-asc">ID - Terlama</option>
                <option value="date-desc">Tanggal - Terbaru</option>
                <option value="date-asc">Tanggal - Terlama</option>
              </select>
            </div>
            <div className="flex items-center gap-2 flex-1">
              <Search className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari nama, nomor telepon, atau plat..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 border-2 border-gray-200 rounded-xl px-3 py-2 focus:border-gray-800 focus:ring-0 transition"
              />
            </div>
          </div>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
                <tr>
                  <th className="px-3 py-3 text-left text-xs font-semibold">ID</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold">No Antrian</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold">Nama</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold">No Telp</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold">Plat</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold">Layanan</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold">Tanggal</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold">Harga</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold">Status Pembayaran</th>
                  <th className="px-3 py-3 text-left text-xs font-semibold">Status</th>
                  <th className="px-3 py-3 text-center text-xs font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {sortedReservations.map((res, index) => (
                  <motion.tr
                    key={res.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className={`transition ${
                      res.status === "dibatalkan"
                        ? "bg-red-50 hover:bg-red-100"
                        : "hover:bg-gray-50"
                    }`}>
                    <td className="px-3 py-3 text-xs text-gray-600 font-mono">{res.id}</td>
                    <td className="px-3 py-3 text-xs font-semibold text-blue-700 bg-blue-50 rounded px-2 py-1">{res.queue_number || "-"}</td>
                    <td className="px-3 py-3 text-xs text-gray-800 font-medium">{res.name}</td>
                    <td className="px-3 py-3 text-xs text-gray-600">{res.phone_number}</td>
                    <td className="px-3 py-3 text-xs text-gray-600 font-mono">{res.plate}</td>
                    <td className="px-3 py-3 text-xs text-gray-600">{res.service}</td>
                    <td className="px-3 py-3 text-xs text-gray-600">
                      {formatDateFromString(res.order_date)}
                    </td>
                    <td className="px-3 py-3 text-xs text-gray-800 font-semibold">Rp {res.price.toLocaleString()}</td>
                    <td className="px-3 py-3">
                      {!res.payment_status || res.payment_status === "pending" ? (
                        <button
                          onClick={() => handleConfirmCashPayment(res.id)}
                          className="text-xs px-3 py-1.5 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition font-semibold cursor-pointer">
                          Belum Dibayar (Klik untuk ubah)
                        </button>
                      ) : (
                        getPaymentStatusBadge(res.payment_status)
                      )}
                    </td>
                    <td className="px-3 py-3">
                      <select
                        value={res.status}
                        onChange={(e) => handleStatusChange(res.id, e.target.value)}
                        disabled={res.status === "dibatalkan"}
                        className={`text-xs border-2 rounded-lg px-2 py-1 focus:ring-0 transition ${
                          res.status === "dibatalkan"
                            ? "border-red-300 bg-red-50 text-red-700 font-semibold cursor-not-allowed opacity-60"
                            : "border-gray-200 focus:border-gray-800"
                        }`}>
                        <option value="pending">Pending</option>
                        <option value="dibatalkan">Dibatalkan</option>
                        <option value="dalam_antrian">Dalam Antrean</option>
                        <option value="sedang_dicuci">Sedang Dicuci</option>
                        <option value="pencucian_selesai">Pencucian Selesai</option>
                        <option value="selesai">Selesai</option>
                      </select>
                    </td>
                    <td className="px-3 py-3 text-center">
                      <div className="flex gap-2 justify-center flex-wrap">
                        <button
                          onClick={() => handleDelete(res.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition text-xs font-medium">
                          <Trash2 className="w-3.5 h-3.5" />
                          Hapus
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ReservationsData;
