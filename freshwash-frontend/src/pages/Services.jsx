import React, { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";
import axios from "axios";
import { X, Sparkles, Clock, Shield, Star, TrendingUp } from "lucide-react";

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

const Services = () => {
  const navigate = useNavigate();
  const [regularServices, setRegularServices] = useState([]);
  const [bundlingServices, setBundlingServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/services")
      .then((res) => {
        const data = res.data;
        setRegularServices(data.filter((item) => item.is_bundling === 0));
        setBundlingServices(data.filter((item) => item.is_bundling === 1));
      })
      .catch((err) => console.error("Failed to fetch services:", err));
  }, []);

  const handleOpenModal = (service) => {
    setSelectedService(service);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setTimeout(() => setSelectedService(null), 300);
  };

  const handleReservationClick = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      Swal.fire({
        icon: "warning",
        title: "Anda belum signin",
        text: "Silakan signin terlebih dahulu untuk melakukan reservasi.",
        confirmButtonText: "Signin sekarang",
        denyButtonText: "Batal",
        showDenyButton: true,
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/signin");
        }
      });
    } else {
      navigate("/reservation");
    }
  };

  return (
    <MainLayout>
      <section className="container mx-auto px-4 py-8 min-h-screen">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-3xl p-8 md:p-12 mb-8 text-white shadow-2xl">
          <div className="max-w-3xl">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-medium">Layanan Profesional</span>
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Pilih Layanan Terbaik untuk Kendaraan Anda
            </h1>
            <p className="text-gray-300 text-lg mb-6">
              Kami menyediakan berbagai paket cuci kendaraan dengan harga terjangkau dan kualitas terjamin
            </p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-400" />
                <span className="text-sm">Layanan Cepat</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-400" />
                <span className="text-sm">Garansi Kualitas</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-400" />
                <span className="text-sm">Rating Terbaik</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Paket Reguler */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Layanan Reguler</h2>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <TrendingUp className="w-4 h-4" />
              <span>{regularServices.length} Layanan Tersedia</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
            {regularServices.map((service, index) => {
              return (
                <motion.div
                  key={service.service_id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                  className="bg-white border-2 border-gray-100 rounded-xl shadow-md hover:shadow-xl hover:border-gray-300 transition-all">
                  <div className="p-5">
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4 mb-4 text-center">
                      <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Sparkles className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <h3 className="text-base font-bold mb-2 text-gray-800 line-clamp-2 min-h-[3rem]">{service.name}</h3>
                    {service.prices && (
                      <div className="mb-4">
                        <div className="text-xs text-gray-500 mb-1">Mulai dari</div>
                        <p className="text-xl font-bold text-gray-800">Rp {Number(service.prices.S).toLocaleString()}</p>
                      </div>
                    )}
                  </div>
                  <div className="px-5 pb-5">
                    <button
                      onClick={() => handleOpenModal(service)}
                      className="w-full bg-gray-800 hover:bg-gray-900 text-white text-sm font-semibold px-4 py-3 rounded-lg transition-all shadow-md hover:shadow-lg">
                      Lihat Selengkapnya
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Bundling Services */}
        {bundlingServices.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Paket Bundling</h2>
              <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-md">
                <Star className="w-4 h-4" />
                <span>Hemat & Lengkap</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
              {bundlingServices.map((bundle, index) => {
                return (
                  <motion.div
                    key={bundle.service_id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ y: -5 }}
                    className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-xl shadow-md hover:shadow-xl hover:border-yellow-400 transition-all relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-gradient-to-br from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                      BUNDLING
                    </div>
                    <div className="p-5">
                      <div className="bg-white rounded-lg p-4 mb-4 text-center">
                        <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-2">
                          <Star className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      <h3 className="text-base font-bold mb-2 text-gray-800 line-clamp-2 min-h-[3rem]">{bundle.name}</h3>
                      {bundle.prices && (
                        <div className="mb-4">
                          <div className="text-xs text-gray-600 mb-1">Mulai dari</div>
                          <p className="text-xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                            Rp {Number(bundle.prices.S).toLocaleString()}
                          </p>
                        </div>
                      )}
                    </div>
                    <div className="px-5 pb-5">
                      <button
                        onClick={() => handleOpenModal(bundle)}
                        className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white text-sm font-semibold px-4 py-3 rounded-lg transition-all shadow-md hover:shadow-lg">
                        Lihat Selengkapnya
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-8 text-center">
          <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800 mb-2">Jaminan Kepuasan Pelanggan</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Kami berkomitmen memberikan layanan terbaik dengan tenaga profesional dan peralatan modern. 
            Kepuasan Anda adalah prioritas kami!
          </p>
        </motion.div>
      </section>

      {/* Modal Detail Service */}
      <AnimatePresence>
        {showModal && selectedService && (
          <>
            {/* Backdrop with Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between rounded-t-2xl">
                  <h2 className="text-2xl font-bold text-gray-800">Detail Layanan</h2>
                  <button
                    onClick={handleCloseModal}
                    className="p-2 hover:bg-gray-100 rounded-full transition">
                    <X className="w-6 h-6 text-gray-600" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Service Name */}
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    {selectedService.name}
                  </h3>

                  {/* Description */}
                  {selectedService.description && (
                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-gray-800 mb-2">Deskripsi</h4>
                      <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                        {selectedService.description}
                      </p>
                    </div>
                  )}

                  {/* Prices */}
                  {selectedService.prices && (
                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-gray-800 mb-3">Harga</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {Object.entries(selectedService.prices).map(([size, price]) => (
                          <div
                            key={size}
                            className="border-2 border-gray-200 rounded-lg p-4 text-center">
                            <div className="text-sm font-medium text-gray-600 mb-1">
                              Ukuran {size}
                            </div>
                            <div className="text-2xl font-bold text-gray-800">
                              Rp {Number(price).toLocaleString()}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Reservation Button */}
                  <button
                    onClick={handleReservationClick}
                    className="w-full bg-gray-800 hover:bg-gray-900 text-white text-lg font-semibold px-6 py-4 rounded-lg transition shadow-lg hover:shadow-xl">
                    Reservasi Sekarang
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </MainLayout>
  );
};

export default Services;
