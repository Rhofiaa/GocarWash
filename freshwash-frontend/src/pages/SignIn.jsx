import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";
import { motion } from "framer-motion";
import { Mail, Lock, LogIn, ArrowLeft, Sparkles } from "lucide-react";
import logoFreshwash from "../assets/freshwash-logo.png";

const SignIn = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanedEmail = formData.email.trim().toLowerCase();
    const cleanedPassword = formData.password.trim();

    // Regex validasi email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!cleanedEmail || !cleanedPassword) {
      setError("Pastikan semua kolom diisi.");
      return;
    }

    if (!emailRegex.test(cleanedEmail)) {
      setError("Format email tidak valid.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/signin",
        {
          email: cleanedEmail,
          password: cleanedPassword,
        }
      );

      if (response.status === 200) {
        const { token, role } = response.data;

        localStorage.setItem("token", token);
        localStorage.setItem("role", role);

        Swal.fire({
          icon: "success",
          title: "Berhasil Masuk!",
          text: `Selamat datang kembali, ${role}!`,
          timer: 2000,
          showConfirmButton: false,
        });

        // Redirect based on role
        if (role === "admin") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      }
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);
      setError(
        error.response?.data?.message ||
          "Signin gagal. Silakan periksa kredensial Anda."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const adminWhatsAppNumber = "6281234567890";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 flex items-center justify-center px-4 py-12">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-gray-400/20 to-gray-600/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-gray-400/20 to-gray-600/20 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md">
        
        {/* Back to Home Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Kembali ke Beranda</span>
        </Link>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-8 text-center relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-12 -mb-12"></div>
            
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="relative">
              <div className="bg-white rounded-full p-4 inline-block shadow-xl mb-4">
                <img
                  src={logoFreshwash}
                  alt="FreshWash Logo"
                  className="h-12 w-auto"
                />
              </div>
            </motion.div>
            
            <h2 className="text-2xl font-bold text-white mb-2">Selamat Datang Kembali!</h2>
            <p className="text-gray-300 text-sm">Masuk untuk melanjutkan ke FreshWash</p>
          </div>

          {/* Form */}
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="nama@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="block w-full pl-11 pr-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl 
                             text-gray-900 placeholder:text-gray-400 
                             focus:border-gray-800 focus:ring-0 focus:bg-white
                             transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const email = formData.email.trim();
                      if (!email) {
                        Swal.fire({
                          icon: "warning",
                          title: "Email belum diisi",
                          text: "Mohon isi email terlebih dahulu untuk reset password.",
                        });
                        return;
                      }
                      const message = encodeURIComponent(
                        `Halo, Admin. Saya ingin reset password dengan email ${email}`
                      );
                      const url = `https://wa.me/${adminWhatsAppNumber}?text=${message}`;
                      window.open(url, "_blank");
                    }}
                    className="text-xs text-gray-600 hover:text-gray-800 font-medium hover:underline"
                  >
                    Lupa Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    placeholder="Masukkan password"
                    value={formData.password}
                    onChange={handleChange}
                    className="block w-full pl-11 pr-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl 
                             text-gray-900 placeholder:text-gray-400 
                             focus:border-gray-800 focus:ring-0 focus:bg-white
                             transition-all"
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 border-l-4 border-red-500 p-3 rounded-lg">
                  <p className="text-sm text-red-700">{error}</p>
                </motion.div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r from-gray-800 to-gray-900 
                          text-white font-semibold px-6 py-3.5 rounded-xl shadow-lg 
                          hover:shadow-xl transition-all
                          ${isLoading ? "opacity-50 cursor-not-allowed" : "hover:scale-[1.02]"}`}>
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Memproses...</span>
                  </>
                ) : (
                  <>
                    <LogIn className="w-5 h-5" />
                    <span>Masuk Sekarang</span>
                  </>
                )}
              </button>
            </form>

            {/* Sign Up Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Belum punya akun?{" "}
                <Link
                  to="/signup"
                  className="font-semibold text-gray-800 hover:text-gray-900 hover:underline">
                  Daftar Sekarang
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span className="text-xs font-medium text-gray-700">Terpercaya oleh 1000+ Pelanggan</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SignIn;
