import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Building2,
  BarChart3,
  Newspaper,
  Store,
  Video,
  FileText,
  ArrowRight,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const QuickAccess = () => {
  const { isDark } = useTheme();

  const quickAccessData = [
    {
      id: 1,
      title: "Profil Desa",
      icon: Building2,
      description: "Sejarah, visi misi, dan potensi desa",
      link: "/profil",
      color: "emerald",
      bgColor: "bg-emerald-500/10",
      iconColor: "text-emerald-500",
    },
    {
      id: 2,
      title: "Statistik",
      icon: BarChart3,
      description: "Data demografi penduduk desa",
      link: "/statistik",
      color: "teal",
      bgColor: "bg-teal-500/10",
      iconColor: "text-teal-500",
    },
    {
      id: 3,
      title: "Berita",
      icon: Newspaper,
      description: "Informasi dan pengumuman terbaru",
      link: "/berita",
      color: "purple",
      bgColor: "bg-purple-500/10",
      iconColor: "text-purple-500",
    },
    {
      id: 4,
      title: "UMKM",
      icon: Store,
      description: "Katalog produk UMKM lokal",
      link: "/umkm",
      color: "orange",
      bgColor: "bg-orange-500/10",
      iconColor: "text-orange-500",
    },
    {
      id: 5,
      title: "CCTV",
      icon: Video,
      description: "Pemantauan keamanan publik",
      link: "/cctv",
      color: "red",
      bgColor: "bg-red-500/10",
      iconColor: "text-red-500",
    },
    {
      id: 6,
      title: "Pengaduan & Layanan",
      icon: FileText,
      description: "Ajukan pengaduan & surat warga",
      link: "/pengajuandokumen",
      color: "teal",
      bgColor: "bg-teal-500/10",
      iconColor: "text-teal-500",
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.08,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section className={`py-16 md:py-24 transition-colors duration-500 ${
      isDark ? "bg-[#040812] text-white" : "bg-gray-50 text-gray-900"
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-3 ${isDark ? "text-white" : "text-gray-900"}`}>
            Layanan <span className="text-emerald-600">Portal Desa</span>
          </h2>
          <p className={`max-w-2xl mx-auto text-sm md:text-base ${isDark ? "text-slate-400" : "text-gray-600"}`}>
            Akses cepat berbagai layanan dan informasi desa secara digital
          </p>
          <div className="w-20 h-1 bg-emerald-600 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Grid Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {quickAccessData.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.2 },
                }}
                className={`group relative rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border ${
                  isDark
                    ? "bg-slate-900 border-slate-800 hover:border-emerald-500/40 text-white"
                    : "bg-white border-gray-100 hover:border-emerald-200 text-gray-900"
                }`}
              >
                <Link to={item.link} className="block p-6 md:p-8">
                  <div className="relative z-10">
                    <div
                      className={`inline-flex items-center justify-center w-14 h-14 ${item.bgColor} rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className={`w-7 h-7 ${item.iconColor}`} />
                    </div>

                    <h3 className={`text-lg font-bold mb-2 transition-colors duration-300 ${
                      isDark ? "text-white group-hover:text-emerald-400" : "text-gray-900 group-hover:text-emerald-600"
                    }`}>
                      {item.title}
                    </h3>

                    <p className={`text-sm leading-relaxed mb-4 ${isDark ? "text-slate-400" : "text-gray-600"}`}>
                      {item.description}
                    </p>

                    <div className="flex items-center gap-2 text-emerald-500 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                      <span>Buka Layanan</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QuickAccess;