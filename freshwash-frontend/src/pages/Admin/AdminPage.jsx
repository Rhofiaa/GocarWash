import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, Calendar, MessageSquare, LogOut, Shield, TrendingUp, CheckCircle, Clock, XCircle } from "lucide-react";
import axios from "axios";

// Helper function untuk parse tanggal dengan benar (avoid timezone shift)
const formatDateFromString = (dateString) => {
  if (!dateString) return "-";
  const parts = dateString.split("-");
  if (parts.length < 3) return dateString;
  const [year, month, day] = parts;
  const date = new Date(year, parseInt(month) - 1, parseInt(day));
  return date.toLocaleDateString("id-ID", { day: "2-digit", month: "short" });
};

const AdminPage = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalReservations: 0,
    totalReviews: 0,
    pendingReservations: 0,
    completedReservations: 0,
    canceledReservations: 0
  });
  const [recentReservations, setRecentReservations] = useState([]);
  const [recentReviews, setRecentReviews] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      // Fetch all data
      const [usersRes, reservationsRes, reviewsRes] = await Promise.all([
        axios.get("http://localhost:3000/api/admin/users"),
        axios.get("http://localhost:3000/api/admin/reservations", { headers }),
        axios.get("http://localhost:3000/api/admin/reviews")
      ]);

      const users = usersRes.data;
      const reservations = reservationsRes.data;
      const reviews = reviewsRes.data;

      // Calculate stats
      const pending = reservations.filter(r => r.status === "pending" || r.status === "dalam_antrian").length;
      const completed = reservations.filter(r => r.status === "selesai").length;
      const canceled = reservations.filter(r => r.status === "dibatalkan").length;

      setStats({
        totalUsers: users.length,
        totalReservations: reservations.length,
        totalReviews: reviews.length,
        pendingReservations: pending,
        completedReservations: completed,
        canceledReservations: canceled
      });

      // Get recent data (last 5)
      setRecentReservations(reservations.slice(0, 5));
      setRecentReviews(reviews.slice(0, 5));
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/";
  };

  const menuItems = [
    {
      to: "/admin/reservations",
      icon: Calendar,
      title: "Data Reservasi",
      description: "Pantau status reservasi",
      gradient: "from-purple-500 to-purple-600"
    },
    {
      to: "/admin/reviews",
      icon: MessageSquare,
      title: "Data Review",
      description: "Kelola ulasan pelanggan",
      gradient: "from-green-500 to-green-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-gray-400/20 to-gray-600/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-gray-400/20 to-gray-600/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white px-6 py-3 rounded-2xl shadow-xl mb-4">
            <Shield className="w-6 h-6" />
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          </div>
          <p className="text-gray-600">Kelola semua data FreshWash dari satu tempat</p>
        </motion.div>

        {/* Stats Overview - 6 Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          <div className="bg-white rounded-xl shadow-md p-4">
            <div className="flex flex-col">
              <div className="bg-blue-100 p-2 rounded-lg w-fit mb-2">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-xs text-gray-600 mb-1">Total Users</p>
              <p className="text-2xl font-bold text-gray-800">{stats.totalUsers}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4">
            <div className="flex flex-col">
              <div className="bg-purple-100 p-2 rounded-lg w-fit mb-2">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-xs text-gray-600 mb-1">Total Reservasi</p>
              <p className="text-2xl font-bold text-gray-800">{stats.totalReservations}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4">
            <div className="flex flex-col">
              <div className="bg-green-100 p-2 rounded-lg w-fit mb-2">
                <MessageSquare className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-xs text-gray-600 mb-1">Total Review</p>
              <p className="text-2xl font-bold text-gray-800">{stats.totalReviews}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4">
            <div className="flex flex-col">
              <div className="bg-yellow-100 p-2 rounded-lg w-fit mb-2">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <p className="text-xs text-gray-600 mb-1">Pending</p>
              <p className="text-2xl font-bold text-gray-800">{stats.pendingReservations}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4">
            <div className="flex flex-col">
              <div className="bg-emerald-100 p-2 rounded-lg w-fit mb-2">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              </div>
              <p className="text-xs text-gray-600 mb-1">Selesai</p>
              <p className="text-2xl font-bold text-gray-800">{stats.completedReservations}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4">
            <div className="flex flex-col">
              <div className="bg-red-100 p-2 rounded-lg w-fit mb-2">
                <XCircle className="w-5 h-5 text-red-600" />
              </div>
              <p className="text-xs text-gray-600 mb-1">Dibatalkan</p>
              <p className="text-2xl font-bold text-gray-800">{stats.canceledReservations}</p>
            </div>
          </div>
        </motion.div>

        {/* Recent Data Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          {/* Recent Reservations */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800">Reservasi Terbaru</h3>
              <Link to="/admin/reservations" className="text-sm text-purple-600 hover:text-purple-700 font-medium">
                Lihat Semua →
              </Link>
            </div>
            <div className="space-y-3">
              {recentReservations.length > 0 ? (
                recentReservations.map((res) => (
                  <div key={res.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-800">{res.name}</p>
                      <p className="text-xs text-gray-600">{res.service} • {res.plate}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-mono text-gray-500">{formatDateFromString(res.order_date)}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        res.status === "selesai" ? "bg-green-100 text-green-700" :
                        res.status === "dibatalkan" ? "bg-red-100 text-red-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>
                        {res.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center py-4">Belum ada reservasi</p>
              )}
            </div>
          </motion.div>

          {/* Recent Reviews */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800">Review Terbaru</h3>
              <Link to="/admin/reviews" className="text-sm text-green-600 hover:text-green-700 font-medium">
                Lihat Semua →
              </Link>
            </div>
            <div className="space-y-3">
              {recentReviews.length > 0 ? (
                recentReviews.map((review) => (
                  <div key={review.review_id} className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-semibold text-gray-800">{review.user}</p>
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        <span className="text-xs font-bold text-gray-700">{review.rating}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 line-clamp-2">{review.comment}</p>
                    <p className="text-xs text-gray-400 mt-1">Order #{review.order_id}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center py-4">Belum ada review</p>
              )}
            </div>
          </motion.div>
        </div>
        
        {/* Menu Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 max-w-3xl mx-auto">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.to}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}>
                <Link
                  to={item.to}
                  className="block bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-5 group">
                  <div className={`bg-gradient-to-r ${item.gradient} w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-lg font-bold text-gray-800 mb-1">{item.title}</h2>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Logout Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center">
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all">
            <LogOut className="w-5 h-5" />
            <span>Logout Admin</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminPage;
