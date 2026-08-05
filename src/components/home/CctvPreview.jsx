import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Video, MapPin, ChevronRight, Wifi } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { cctvDataList } from "../../data/villageMapData";

const CctvPreview = () => {
  const { isDark } = useTheme();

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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row justify-between items-center mb-12 md:mb-16"
        >
          <div className="text-center sm:text-left">
            <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>
              CCTV <span className="text-emerald-600">Live Desa</span>
            </h2>
            <p className={`text-sm md:text-base ${isDark ? "text-slate-400" : "text-gray-600"}`}>
              Pantau {cctvDataList.length} titik lokasi kamera pemantau keamanan wilayah secara siaran langsung
            </p>
          </div>
          <Link
            to="/cctv"
            className="group inline-flex items-center gap-2 mt-4 sm:mt-0 text-emerald-500 font-semibold hover:text-emerald-400 transition-colors duration-200 text-sm"
          >
            Lihat Semua CCTV
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>

        {/* Grid CCTV */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
          {cctvDataList.map((item, index) => {
            return (
              <motion.div
                key={item.id}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-30px" }}
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.2 },
                }}
                className={`group rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border text-left w-full ${
                  isDark
                    ? "bg-slate-900 border-slate-800 text-white hover:border-emerald-500/40"
                    : "bg-white border-gray-100 text-gray-900 hover:border-emerald-200"
                }`}
              >
                <Link to="/cctv" className="block">
                  <div className="relative">
                    <div className="relative overflow-hidden aspect-[4/3] bg-gray-800">
                      <img
                        src={item.streamUrl}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />

                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-300"></span>
                        </span>
                        LIVE
                      </div>

                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500 text-white">
                        <Wifi className="w-2.5 h-2.5" />
                        {item.rw}
                      </div>
                    </div>

                    <div className="p-3">
                      <h3 className={`text-xs font-bold mb-1 transition-colors duration-300 line-clamp-1 ${
                        isDark ? "text-white group-hover:text-emerald-400" : "text-gray-900 group-hover:text-emerald-600"
                      }`}>
                        {item.name}
                      </h3>
                      <div className={`flex items-center gap-1 text-[11px] ${isDark ? "text-slate-400" : "text-gray-500"}`}>
                        <MapPin className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                        <span className="line-clamp-1">{item.description}</span>
                      </div>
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

export default CctvPreview;
