import React, { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Pencil,
  CalendarDays,
  Clock,
  HelpCircle,
  LogOut,
  History,
  Star,
  Award,
  Zap,
} from "lucide-react";
import axios from "axios";
import Swal from "sweetalert2";

const Profile = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    photoUrl: "",
  });
  const [stats, setStats] = useState({
    totalOrders: 0,
    onProgress: 0,
    completed: 0,
  });

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/user/profile", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        setUser({
          name: response.data.name,
          email: response.data.email,
          photoUrl: response.data.photoUrl || "",
        });
      } catch (error) {
        Swal.fire("Error", "Gagal memuat data profil", "error");
      }
    };

    const fetchStats = async () => {
      try {
        const statsRes = await axios.get("http://localhost:3000/api/user/statistics", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        
        setStats({
          totalOrders: statsRes.data.totalReservasi || 0,
          onProgress: statsRes.data.sedangProses || 0,
          completed: statsRes.data.selesai || 0,
        });
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      }
    };

    fetchUserProfile();
    fetchStats();
  }, []);

  const menuItems = [
    {
      icon: <Pencil className="w-7 h-7" />,
      text: "Edit Profil",
      to: "/profile/edit",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: <CalendarDays className="w-7 h-7" />,
      text: "Reservasi Anda",
      to: "/profile/orders",
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      icon: <Clock className="w-7 h-7" />,
      text: "Pengerjaan Pencucian",
      to: "/profile/on-progress",
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      icon: <History className="w-7 h-7" />,
      text: "Riwayat Reservasi",
      to: "/profile/history",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      icon: <HelpCircle className="w-7 h-7" />,
      text: "Bantuan",
      external: "https://wa.me/6281234567890",
      color: "text-teal-600",
      bg: "bg-teal-50",
    },
  ];

  const handleLogout = (e) => {
    e.preventDefault();
    Swal.fire({
      title: "Anda yakin ingin Keluar?",
      text: "Semua sesi Anda akan berakhir.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, Keluar!",
      cancelButtonText: "Batal",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        window.location.href = "/";
      }
    });
  };

  return (
    <MainLayout>
      <motion.div
        className="max-w-5xl mx-auto py-6 px-4 min-h-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Profile Card - Enhanced */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-6 mb-6 shadow-xl text-white">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={user.photoUrl || "https://www.gravatar.com/avatar/?d=mp"}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover border-4 border-white/20"
              />
              <div className="absolute -bottom-1 -right-1 bg-green-500 w-6 h-6 rounded-full border-2 border-gray-900"></div>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">
                {user.name || "Nama Pengguna"}
              </h2>
              <p className="text-gray-300 text-sm">{user.email || "Email"}</p>
            </div>
            <Link
              to="/profile/edit"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg transition flex items-center gap-2">
              <Pencil className="w-4 h-4" />
              <span className="hidden md:inline">Edit</span>
            </Link>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-4 shadow-md border-l-4 border-blue-500">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 p-3 rounded-lg">
                <CalendarDays className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-800">{stats.totalOrders}</div>
                <div className="text-xs text-gray-600">Total Reservasi</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl p-4 shadow-md border-l-4 border-orange-500">
            <div className="flex items-center gap-3">
              <div className="bg-orange-50 p-3 rounded-lg">
                <Zap className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-800">{stats.onProgress}</div>
                <div className="text-xs text-gray-600">Sedang Proses</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl p-4 shadow-md border-l-4 border-green-500">
            <div className="flex items-center gap-3">
              <div className="bg-green-50 p-3 rounded-lg">
                <Award className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-800">{stats.completed}</div>
                <div className="text-xs text-gray-600">Selesai</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Menu Grid - Larger */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {menuItems.map((item, index) =>
            item.external ? (
              <motion.a
                key={index}
                href={item.external}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all border border-gray-100"
              >
                <div className={`${item.bg} w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto`}>
                  <div className={item.color}>{item.icon}</div>
                </div>
                <h3 className="text-sm font-semibold text-center text-gray-800">{item.text}</h3>
              </motion.a>
            ) : (
              <motion.div
                key={index}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={item.to}
                  className="block bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all border border-gray-100"
                >
                  <div className={`${item.bg} w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto`}>
                    <div className={item.color}>{item.icon}</div>
                  </div>
                  <h3 className="text-sm font-semibold text-center text-gray-800">{item.text}</h3>
                </Link>
              </motion.div>
            )
          )}
        </div>

        {/* Logout Button - Prominent */}
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          onClick={handleLogout}
          className="w-full bg-white border-2 border-red-200 text-red-600 rounded-xl p-4 hover:bg-red-50 hover:border-red-300 transition-all shadow-md flex items-center justify-center gap-3 font-semibold"
        >
          <LogOut className="w-5 h-5" />
          <span>Keluar dari Akun</span>
        </motion.button>
      </motion.div>
    </MainLayout>
  );
};

export default Profile;
