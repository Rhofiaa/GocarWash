import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { Search, ArrowUpDown, Trash2, Star, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

// Helper function untuk parse tanggal dengan benar (avoid timezone shift)
const formatDateFromString = (dateString) => {
  if (!dateString) return "-";
  // Jika sudah dalam format ISO datetime, ambil bagian tanggalnya
  const datePart = dateString.split("T")[0] || dateString.split(" ")[0];
  const parts = datePart.split("-");
  if (parts.length !== 3) return dateString;
  const [year, month, day] = parts;
  const date = new Date(year, parseInt(month) - 1, day);
  return date.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
};

const ReviewsData = () => {
  const [reviewList, setReviewList] = useState([]);
  const [sortOption, setSortOption] = useState("date-desc");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/admin/reviews");
        setReviewList(response.data);
      } catch (error) {
        console.error("Gagal mengambil data review:", error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Gagal mengambil data review.",
        });
      }
    };

    fetchReviews();
  }, []);

  const handleDelete = async (reviewId) => {
    const result = await Swal.fire({
      title: "Yakin ingin menghapus review ini?",
      text: "Tindakan ini tidak bisa dibatalkan!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Ya, hapus!",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:3000/api/admin/reviews/${reviewId}`);
        setReviewList((prev) => prev.filter((review) => review.review_id !== reviewId));
        Swal.fire({
          icon: "success",
          title: "Berhasil!",
          text: "Review berhasil dihapus.",
          timer: 2000,
          showConfirmButton: false,
        });
      } catch (error) {
        console.error("Gagal menghapus review:", error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Gagal menghapus review.",
        });
      }
    }
  };

  const filteredReviews = reviewList.filter((review) => {
    const keyword = searchQuery.toLowerCase();
    return (
      review.user.toLowerCase().includes(keyword) ||
      review.comment.toLowerCase().includes(keyword) ||
      review.order_id.toString().includes(keyword)
    );
  });

  const sortedReviews = filteredReviews.sort((a, b) => {
    switch (sortOption) {
      case "date-asc":
        return a.created_at.localeCompare(b.created_at);
      case "date-desc":
        return b.created_at.localeCompare(a.created_at);
      case "rating-asc":
        return a.rating - b.rating;
      case "rating-desc":
        return b.rating - a.rating;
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
            <h2 className="text-2xl font-bold text-gray-800">Data Review</h2>
            <p className="text-sm text-gray-600 mt-1">Kelola semua ulasan dari pelanggan</p>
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
                <option value="date-desc">Tanggal Terbaru</option>
                <option value="date-asc">Tanggal Terlama</option>
                <option value="rating-desc">Rating Tertinggi</option>
                <option value="rating-asc">Rating Terendah</option>
              </select>
            </div>
            <div className="flex items-center gap-2 flex-1">
              <Search className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari nama, komentar, atau order ID..."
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
                  <th className="px-4 py-3 text-left text-sm font-semibold">Nama</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Order ID</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Rating</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Komentar</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Tanggal</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {sortedReviews.map((review, index) => (
                  <motion.tr
                    key={review.review_id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3 text-sm text-gray-800 font-medium">{review.user}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 font-mono">{review.order_id}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold text-gray-800">{review.rating}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 max-w-xs truncate">{review.comment}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {formatDateFromString(review.created_at)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => handleDelete(review.review_id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition text-xs font-medium">
                        <Trash2 className="w-3.5 h-3.5" />
                        Hapus
                      </button>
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

export default ReviewsData;
