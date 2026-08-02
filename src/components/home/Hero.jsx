import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Store, ChevronRight, Video, MapPin, Wifi } from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

const Hero = () => {
  const [cctvExpanded, setCctvExpanded] = useState(false);
  const { isDark } = useTheme();

  const heroData = {
    title: "Selamat Datang di Desa Sukamanah",
    subtitle:
      "Portal resmi yang menyediakan informasi desa, pelayanan publik, berita, statistik penduduk, UMKM lokal, CCTV publik, dan pengajuan dokumen desa.",
    backgroundImage:
      "https://www.hiti.or.id/storage/2025/04/sawah_2.jpg",
    stats: [
      { label: "Warga", value: "5.840+", color: "green" },
      { label: "UMKM", value: "80+", color: "blue" },
      { label: "Aparat", value: "14", color: "purple" },
    ],
    featuredCctv: {
      name: "CCTV Utama Krajan RW 01",
      location: "Gerbang Utama & Akses Masuk RW 01",
      status: "online",
      thumbnail: "https://images.unsplash.com/photo-1473163928189-364b2c4e1135?w=800&h=600&fit=crop&crop=center",
    },
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16 md:pt-20">
      {/* Background dengan overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-500"
        style={{
          backgroundImage: `url(${heroData.backgroundImage})`,
        }}
      >
        <div className={`absolute inset-0 bg-gradient-to-r transition-colors duration-500 ${
          isDark
            ? "from-[#040812]/95 via-[#040812]/50 to-transparent text-white"
            : "from-white/95 via-white/50 to-transparent text-gray-900"
        }`} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 py-12 lg:py-20">
          {/* Kiri: Teks */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex-1 text-center lg:text-left"
          >
            {/* Badge Smart Village */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border ${
                isDark
                  ? "bg-emerald-950/80 border-emerald-500/40 text-emerald-400"
                  : "bg-green-100 border-green-200 text-green-700"
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Smart Village • Digitalisasi Desa Sukamanah
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {heroData.title.split(" ").map((word, i) =>
                word === "Sukamanah" ? (
                  <span key={i} className="text-green-500">
                    {word}{" "}
                  </span>
                ) : (
                  <span key={i}>{word} </span>
                )
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className={`mt-4 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed ${
                isDark ? "text-slate-300" : "text-gray-600"
              }`}
            >
              {heroData.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link
                to="/profil"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Jelajahi Desa
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/umkm"
                className={`group inline-flex items-center justify-center gap-2 px-6 py-3.5 font-semibold rounded-xl border transition-all duration-300 hover:-translate-y-0.5 ${
                  isDark
                    ? "bg-slate-900 text-white border-slate-800 hover:border-emerald-500 hover:text-emerald-400"
                    : "bg-white text-gray-800 border-gray-200 hover:border-green-500 hover:text-green-600"
                }`}
              >
                <Store className="w-4 h-4" />
                Lihat UMKM
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            {/* Statistik mini pendukung */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-10 flex flex-wrap gap-6 justify-center lg:justify-start text-sm"
            >
              {heroData.stats.map((stat, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      stat.color === "green" ? "bg-green-500" :
                      stat.color === "blue" ? "bg-blue-500" :
                      stat.color === "purple" ? "bg-purple-500" :
                      "bg-green-500"
                    }`}
                  ></span>
                  <span className={isDark ? "text-slate-300" : "text-gray-600"}>
                    <strong className={isDark ? "text-white" : "text-gray-900"}>{stat.value}</strong>{" "}
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Kanan: CCTV Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="flex-1 flex justify-center lg:justify-end"
          >
            <button
              onClick={() => setCctvExpanded(true)}
              className="relative w-full max-w-md lg:max-w-lg group text-left"
            >
              <div className={`rounded-2xl overflow-hidden shadow-2xl border-4 backdrop-blur-sm ${
                isDark ? "border-slate-800 bg-slate-900" : "border-white/50 bg-white"
              }`}>
                <div className="relative aspect-[4/3] bg-gray-800">
                  <img
                    src={heroData.featuredCctv.thumbnail}
                    alt={heroData.featuredCctv.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                  
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-300"></span>
                    </span>
                    LIVE
                  </div>

                  <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-emerald-500 text-white px-2.5 py-1 rounded-full text-xs font-semibold">
                    <Wifi className="w-3 h-3" />
                    Online
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-14 h-14 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                      <Video className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </div>
                <div className={`p-4 ${isDark ? "bg-slate-900 text-white" : "bg-white text-gray-900"}`}>
                  <h3 className={`text-base font-bold mb-1 transition-colors duration-300 ${
                    isDark ? "text-white group-hover:text-emerald-400" : "text-gray-900 group-hover:text-green-600"
                  }`}>
                    {heroData.featuredCctv.name}
                  </h3>
                  <div className={`flex items-center gap-1.5 text-sm ${isDark ? "text-slate-400" : "text-gray-500"}`}>
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{heroData.featuredCctv.location}</span>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-medium text-emerald-500">Siaran langsung</span>
                    <span className={`text-xs ml-auto ${isDark ? "text-slate-400" : "text-gray-400"}`}>Klik untuk perbesar →</span>
                  </div>
                </div>
              </div>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
