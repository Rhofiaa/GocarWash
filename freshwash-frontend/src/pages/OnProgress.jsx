import React, { useState, useEffect } from "react";
import axios from "axios";
import MainLayout from "../layouts/MainLayout";
import { motion } from "framer-motion";
import { AlertCircle, Loader } from "lucide-react";

// Helper function untuk parse tanggal dengan benar (avoid timezone shift)
const formatDateFromString = (dateString) => {
  if (!dateString) return "-";
  const parts = dateString.split("-");
  if (parts.length !== 3) return dateString;
  const [year, month, day] = parts;
  const date = new Date(year, parseInt(month) - 1, day);
  return date.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
};

const OnProgress = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const statusMapping = {
    dalam_antrian: "Dalam Antrian",
    sedang_dicuci: "Sedang Dicuci",
    pencucian_selesai: "Pencucian Selesai",
  };

  const statusColors = {
    dalam_antrian: "bg-blue-50 text-blue-700 border-blue-200",
    sedang_dicuci: "bg-orange-50 text-orange-700 border-orange-200",
    pencucian_selesai: "bg-green-50 text-green-700 border-green-200",
  };

  useEffect(() => {
    const fetchInProgressReservations = async () => {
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

        if (Array.isArray(response.data)) {
          // Filter hanya yang sedang_dicuci, pencucian_selesai
          const inProgress = response.data
            .filter(res => ['sedang_dicuci', 'pencucian_selesai'].includes(res.status))
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          setReservations(inProgress);
        }
        setLoading(false);
      } catch (error) {
        setError("Gagal memuat data pencucian.");
        setLoading(false);
      }
    };

    fetchInProgressReservations();
  }, []);

  if (loading) {
    return (
      <MainLayout>
        <motion.div
          className="max-w-4xl mx-auto pt-6 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}>
          <h2 className="text-2xl font-bold mb-6">Pengerjaan Pencucian</h2>
          <div className="flex items-center justify-center py-12">
            <Loader className="w-8 h-8 animate-spin text-gray-400" />
          </div>
        </motion.div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <motion.div
        className="max-w-4xl mx-auto pt-6 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}>
        <h2 className="text-2xl font-bold mb-6">Pengerjaan Pencucian</h2>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg mb-6 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            {error}
          </div>
        )}

        {reservations.length === 0 ? (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
            <p className="text-gray-600">Tidak ada pencucian yang sedang berlangsung.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {reservations.map((reservation) => (
              <motion.div
                key={reservation.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`border-2 rounded-lg p-6 ${statusColors[reservation.status] || 'bg-gray-50'}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-semibold opacity-75">No Antrian</p>
                    <p className="text-lg font-bold text-blue-700">#{reservation.queue_number || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold opacity-75">ID Reservasi</p>
                    <p className="text-lg font-mono">{reservation.orderId || `FW-${reservation.id}`}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold opacity-75">Status</p>
                    <p className="text-lg font-semibold">
                      {statusMapping[reservation.status] || reservation.status}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold opacity-75">Plat Kendaraan</p>
                    <p className="text-lg font-mono">{reservation.plate_number}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold opacity-75">Jenis Layanan</p>
                    <p className="text-lg">{reservation.servicePackage}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold opacity-75">Tanggal Reservasi</p>
                    <p className="text-lg">{formatDateFromString(reservation.order_date)}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold opacity-75">Harga</p>
                    <p className="text-lg font-semibold">Rp {parseInt(reservation.final_price).toLocaleString('id-ID')}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </MainLayout>
  );
};

export default OnProgress;
