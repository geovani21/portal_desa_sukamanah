import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { CalendarDays, User, ArrowRight, X, BookOpen } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { getInitialBeritaData } from "../../data/beritaData";

const BeritaTerbaru = () => {
  const { isDark } = useTheme();
  const [beritaList] = useState(getInitialBeritaData());
  const [selectedBerita, setSelectedBerita] = useState(null);

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.6,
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
              Berita <span className="text-emerald-600">Terbaru</span>
            </h2>
            <p className={`text-sm md:text-base ${isDark ? "text-slate-400" : "text-gray-600"}`}>
              Informasi dan pengumuman terkini dari Desa Sukamanah
            </p>
          </div>
          <Link
            to="/berita"
            className="group inline-flex items-center gap-2 mt-4 sm:mt-0 text-emerald-500 font-semibold hover:text-emerald-400 transition-colors duration-200 text-sm"
          >
            Lihat Semua Berita
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>

        {/* Grid Berita */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {beritaList.slice(0, 3).map((item, index) => (
            <motion.article
              key={item.id}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
              variants={cardVariants}
              whileHover={{
                y: -8,
                transition: { duration: 0.2 },
              }}
              onClick={() => setSelectedBerita(item)}
              className={`group rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border cursor-pointer ${
                isDark
                  ? "bg-slate-900 border-slate-800 hover:border-emerald-500/40 text-white"
                  : "bg-white border-gray-100 hover:border-emerald-200 text-gray-900"
              }`}
            >
              <div className="relative overflow-hidden aspect-[16/9]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-emerald-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {item.category}
                </div>
                <div className="absolute inset-0 bg-emerald-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-emerald-300 font-bold text-xs">
                  <BookOpen className="w-4 h-4" />
                  <span>Baca Selengkapnya</span>
                </div>
              </div>

              <div className="p-5 md:p-6">
                <div className={`flex items-center gap-4 text-xs mb-3 ${isDark ? "text-slate-400" : "text-gray-500"}`}>
                  <span className="flex items-center gap-1">
                    <CalendarDays className="w-3.5 h-3.5 text-emerald-500" />
                    {item.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-emerald-500" />
                    {item.author}
                  </span>
                </div>

                <h3 className={`text-lg md:text-xl font-bold mb-2 transition-colors duration-300 line-clamp-2 ${
                  isDark ? "text-white group-hover:text-emerald-400" : "text-gray-900 group-hover:text-emerald-600"
                }`}>
                  {item.title}
                </h3>

                <p className={`text-sm leading-relaxed mb-4 line-clamp-3 ${isDark ? "text-slate-400" : "text-gray-600"}`}>
                  {item.summary}
                </p>

                <div className="pt-2 text-xs font-bold text-emerald-500 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Klik Untuk Membaca</span>
                  <span>→</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Modal Popup Detail Berita */}
        <AnimatePresence>
          {selectedBerita && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
              onClick={() => setSelectedBerita(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className={`rounded-2xl max-w-2xl w-full overflow-hidden border shadow-2xl max-h-[90vh] flex flex-col ${
                  isDark
                    ? "bg-[#081c0e] border-emerald-500/40 text-white shadow-[0_0_60px_rgba(16,185,129,0.3)]"
                    : "bg-white border-slate-200 text-slate-900"
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header Image */}
                <div className="relative aspect-[16/9] flex-shrink-0">
                  <img
                    src={selectedBerita.image}
                    alt={selectedBerita.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <button
                    onClick={() => setSelectedBerita(null)}
                    className="absolute top-3 right-3 w-8 h-8 bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black transition-colors z-10"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <span className="bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-md mb-2 inline-block shadow">
                      {selectedBerita.category}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black drop-shadow-md leading-snug">
                      {selectedBerita.title}
                    </h2>
                    <div className="flex items-center gap-4 text-xs text-emerald-300 font-semibold mt-1">
                      <span className="flex items-center gap-1">
                        <CalendarDays className="w-3.5 h-3.5" />
                        {selectedBerita.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5" />
                        {selectedBerita.author}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Body Article Content */}
                <div className="p-6 overflow-y-auto space-y-4 custom-scrollbar">
                  <div className={`p-3 rounded-xl border text-xs italic ${
                    isDark ? "bg-slate-950/80 border-slate-800 text-slate-300" : "bg-emerald-50/80 border-emerald-200 text-slate-700"
                  }`}>
                    "{selectedBerita.summary}"
                  </div>

                  <div className={`text-sm leading-relaxed space-y-3 font-serif ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}>
                    {selectedBerita.content.split("\n\n").map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-800/40 flex justify-end">
                    <button
                      onClick={() => setSelectedBerita(null)}
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow transition-all"
                    >
                      Tutup Berita
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default BeritaTerbaru;