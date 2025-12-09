import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logoFreshwash from "../assets/freshwash-logo.png";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Youtube } from "lucide-react";

const MainLayout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleProfileClick = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      Swal.fire({
        icon: "warning",
        title: "Anda belum signin",
        text: "Silakan signin terlebih dahulu untuk mengakses profile.",
        confirmButtonText: "Signin sekarang",
        denyButtonText: "Batal",
        showDenyButton: true,
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/signin");
        }
      });
    } else {
      navigate("/profile");
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      {/* <header className="bg-[#F8F8F8] shadow-sm"> */}
      <header className="bg-[#F8F8F8] shadow-sm sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center py-4 px-6">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/">
              <motion.img
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                src={logoFreshwash}
                alt="Freshwash Logo"
                className="h-10 w-auto cursor-pointer"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 font-medium">
            <Link to="/about" className="text-stone-950 hover:text-gray-500 transition-colors duration-200">
              About us
            </Link>
            <Link to="/services" className="text-stone-950 hover:text-gray-500 transition-colors duration-200">
              Services
            </Link>
            <button
              onClick={handleProfileClick}
              className="text-stone-950 hover:text-gray-500 transition-colors duration-200 cursor-pointer">
              Profile
            </button>
            {role === "admin" && (
              <Link to="/admin" className="text-stone-950 hover:text-gray-500 transition-colors duration-200">
                Admin
              </Link>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-stone-950 focus:outline-none">
              {/* Icon hamburger menu */}
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Links */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center space-y-4 pb-4">
            <Link
              to="/about"
              onClick={toggleMenu}
              className="text-stone-950 hover:text-gray-700 transition-colors duration-200">
              About us
            </Link>
            <Link
              to="/services"
              onClick={toggleMenu}
              className="text-stone-950 hover:text-gray-700 transition-colors duration-200">
              Services
            </Link>
            <button
              onClick={() => {
                toggleMenu();
                handleProfileClick();
              }}
              className="text-stone-950 hover:text-gray-700 transition-colors duration-200">
              Profile
            </button>
            {role === "admin" && (
              <Link
                to="/admin"
                onClick={toggleMenu}
                className="text-stone-950 hover:text-gray-700 transition-colors duration-200">
                Admin
              </Link>
            )}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer - Tokopedia Style */}
      <footer className="bg-white border-t border-gray-200">
        <div className="container mx-auto px-6 py-10">
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <img src={logoFreshwash} alt="FreshWash" className="h-10 mb-4" />
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Layanan cuci kendaraan profesional dengan kualitas terbaik dan harga terjangkau.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-8 h-8 bg-gray-100 hover:bg-gray-800 rounded-full flex items-center justify-center transition group">
                  <Facebook className="w-4 h-4 text-gray-600 group-hover:text-white" />
                </a>
                <a href="#" className="w-8 h-8 bg-gray-100 hover:bg-gray-800 rounded-full flex items-center justify-center transition group">
                  <Instagram className="w-4 h-4 text-gray-600 group-hover:text-white" />
                </a>
                <a href="#" className="w-8 h-8 bg-gray-100 hover:bg-gray-800 rounded-full flex items-center justify-center transition group">
                  <Twitter className="w-4 h-4 text-gray-600 group-hover:text-white" />
                </a>
                <a href="#" className="w-8 h-8 bg-gray-100 hover:bg-gray-800 rounded-full flex items-center justify-center transition group">
                  <Youtube className="w-4 h-4 text-gray-600 group-hover:text-white" />
                </a>
              </div>
            </div>

            {/* FreshWash */}
            <div>
              <h3 className="font-bold text-gray-800 mb-4">FreshWash</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/" className="text-gray-600 hover:text-gray-800 transition">Beranda</Link>
                </li>
                <li>
                  <Link to="/about" className="text-gray-600 hover:text-gray-800 transition">Tentang Kami</Link>
                </li>
                <li>
                  <Link to="/services" className="text-gray-600 hover:text-gray-800 transition">Layanan</Link>
                </li>
                <li>
                  <Link to="/profile" className="text-gray-600 hover:text-gray-800 transition">Profile</Link>
                </li>
              </ul>
            </div>

            {/* Layanan */}
            <div>
              <h3 className="font-bold text-gray-800 mb-4">Kelola Pesanan</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/reservation" className="text-gray-600 hover:text-gray-800 transition">Reservasi</Link>
                </li>
                <li>
                  <Link to="/your-reservation" className="text-gray-600 hover:text-gray-800 transition">Reservasi Anda</Link>
                </li>
                <li>
                  <Link to="/on-progress" className="text-gray-600 hover:text-gray-800 transition">Sedang Dikerjakan</Link>
                </li>
                <li>
                  <Link to="/history" className="text-gray-600 hover:text-gray-800 transition">Riwayat</Link>
                </li>
              </ul>
            </div>

            {/* Hubungi Kami */}
            <div>
              <h3 className="font-bold text-gray-800 mb-4">Hubungi Kami</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Jl. Raya Cuci No. 123, Jakarta Selatan</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-600 flex-shrink-0" />
                  <span className="text-gray-600">+62 812-3456-7890</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-600 flex-shrink-0" />
                  <span className="text-gray-600">info@freshwash.com</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-xs">© 2025 FreshWash. Hak Cipta Dilindungi.</p>
            <div className="flex gap-6 text-xs text-gray-500">
              <a href="#" className="hover:text-gray-800 transition">Panduan</a>
              <a href="#" className="hover:text-gray-800 transition">Ketentuan</a>
              <a href="#" className="hover:text-gray-800 transition">Privasi</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
