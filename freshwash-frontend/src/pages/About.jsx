import React from "react";
import { motion } from "framer-motion";
import MainLayout from "../layouts/MainLayout";
import logoFreshwash from "../assets/freshwash-logo.png";
import { 
  Target, 
  Zap, 
  Shield, 
  Clock, 
  Award, 
  Users, 
  MapPin, 
  Mail, 
  MessageCircle,
  CheckCircle,
  Star,
  TrendingUp
} from "lucide-react";

const About = () => {
  const features = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Hemat Waktu",
      description: "Cukup booking via website, kami yang urus sisanya",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Kualitas Terjamin",
      description: "Kendaraan Anda ditangani oleh tim berpengalaman",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Aman & Terpercaya",
      description: "Kami menghargai waktu dan kendaraan Anda",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Transparan & Fleksibel",
      description: "Informasi layanan jelas, waktu reservasi fleksibel",
      color: "from-purple-500 to-pink-500",
    },
  ];

  const stats = [
    { icon: <Users className="w-8 h-8" />, value: "1000+", label: "Pelanggan Puas" },
    { icon: <CheckCircle className="w-8 h-8" />, value: "5000+", label: "Kendaraan Dicuci" },
    { icon: <Star className="w-8 h-8" />, value: "4.9", label: "Rating Layanan" },
    { icon: <TrendingUp className="w-8 h-8" />, value: "98%", label: "Tingkat Kepuasan" },
  ];

  return (
    <MainLayout>
      <section className="min-h-screen">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-20 px-6">
          <div className="container mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="mb-6">
              <div className="bg-white rounded-full p-6 inline-block shadow-2xl">
                <img 
                  src={logoFreshwash} 
                  alt="FreshWash Logo" 
                  className="h-20 w-auto" 
                />
              </div>
            </motion.div>
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-5xl font-bold mb-4">
              Tentang FreshWash
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-300 max-w-2xl mx-auto">
              Solusi modern untuk kebutuhan perawatan kendaraan Anda
            </motion.p>
          </div>
        </motion.div>

        <div className="container mx-auto px-6 py-12 space-y-16">
          {/* About FreshWash */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-8 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-8 h-8" />
                  <h2 className="text-3xl font-bold">Tentang FreshWash</h2>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  FreshWash adalah solusi modern untuk kebutuhan perawatan kendaraan Anda. Kami hadir untuk memberikan
                  layanan cuci kendaraan berkualitas tinggi yang bisa diakses secara online, baik di tempat kami maupun
                  langsung di rumah Anda. Tanpa antri, tanpa repot.
                </p>
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border-2 border-blue-200">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <Target className="w-6 h-6 text-blue-600" />
                    Misi Kami
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Memberikan pengalaman terbaik dalam merawat kendaraan, dengan mengedepankan kebersihan, ketepatan waktu, dan
                    kepuasan pelanggan. Kami percaya bahwa perawatan kendaraan tidak harus memakan waktu atau merepotkan.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Statistics */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-3xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">Pencapaian Kami</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: "spring" }}
                  className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
                  <div className="bg-gradient-to-br from-gray-800 to-gray-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Why FreshWash - Features Grid */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">Mengapa FreshWash?</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border border-gray-100">
                  <div className={`bg-gradient-to-br ${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-4 text-white shadow-lg`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Section */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl">
            <h2 className="text-3xl font-bold text-center mb-8">Hubungi Kami</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8" />
                </div>
                <h3 className="font-semibold mb-2">Alamat</h3>
                <p className="text-gray-300 text-sm">Jl. Pramuka No.155, Purwokerto Selatan, Kabupaten Banyumas, Jawa Tengah</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8" />
                </div>
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-gray-300 text-sm">freshwashcling@gmail.com</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8" />
                </div>
                <h3 className="font-semibold mb-2">WhatsApp</h3>
                <p className="text-gray-300 text-sm">+62 812-3456-7890</p>
              </div>
            </div>
            <div className="text-center">
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all text-lg">
                <MessageCircle className="w-6 h-6" />
                Hubungi via WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </MainLayout>
  );
};

export default About;
