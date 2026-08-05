import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, User, Search, Eye, X, BookOpen, Newspaper } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { getInitialBeritaData } from "../data/beritaData";

const Berita = () => {
  const [beritaList] = useState(getInitialBeritaData());
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [selectedBerita, setSelectedBerita] = useState(null);
  const { isDark } = useTheme();

  const categories = ["Semua", ...new Set(beritaList.map((item) => item.category))];

  const filteredBerita = beritaList.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      activeCategory === "Semua" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className={`py-16 md:py-24 min-h-screen transition-all duration-500 ${
      isDark
        ? "bg-[#040812] text-white"
        : "bg-gradient-to-b from-emerald-50/60 via-slate-50 to-white text-slate-900"
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold mb-3 border ${
            isDark ? "bg-emerald-950/80 border-emerald-500/40 text-emerald-400" : "bg-emerald-100 border-emerald-200 text-emerald-700"
          }`}>
            <Newspaper className="w-3.5 h-3.5" />
            <span>Kabar & Informasi Resmi Desa</span>
          </div>

          <h1 className={`text-2xl md:text-3xl lg:text-4xl font-extrabold mb-3 ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Berita & <span className="text-emerald-600">Pengumuman Desa</span>
          </h1>
          <p className={`text-sm md:text-base max-w-2xl mx-auto ${
            isDark ? "text-slate-400" : "text-slate-600"
          }`}>
            Informasi kegiatan, pembangunan, dan pengumuman resmi Desa Sukamanah.
          </p>
          <div className="w-20 h-1 bg-emerald-600 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Search & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col md:flex-row items-center gap-4 mb-10 max-w-5xl mx-auto"
        >
          <div className="relative flex-1 w-full">
            <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${
              isDark ? "text-slate-500" : "text-slate-400"
            }`} />
            <input
              type="text"
              placeholder="Cari kata kunci berita atau pengumuman..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border transition-all outline-none ${
                isDark
                  ? "bg-slate-900 border-slate-800 text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500"
                  : "bg-white border-slate-200 text-slate-900 placeholder-slate-400 shadow-sm focus:ring-2 focus:ring-emerald-500"
              }`}
            />
          </div>

          <div className="flex flex-wrap gap-2 flex-shrink-0">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all border ${
                  activeCategory === category
                    ? isDark
                      ? "bg-emerald-500 text-white border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                      : "bg-emerald-600 text-white border-emerald-600 shadow-md"
                    : isDark
                    ? "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-emerald-50/50 hover:text-emerald-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid Cards */}
        {filteredBerita.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {filteredBerita.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedBerita(item)}
                className={`group rounded-2xl overflow-hidden border transition-all duration-300 relative cursor-pointer flex flex-col ${
                  isDark
                    ? "bg-[#091122] border-cyan-900/50 hover:border-cyan-400 text-white shadow-xl"
                    : "bg-white border-slate-200/90 hover:border-emerald-500 text-slate-900 shadow-md hover:shadow-xl"
                }`}
              >
                <div className="relative aspect-[16/9] bg-black overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                  />
                  <div className="absolute top-3 left-3 bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-lg border border-emerald-400/40">
                    {item.category}
                  </div>
                  <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/70 backdrop-blur-md text-slate-300 text-[10px] px-2 py-0.5 rounded font-mono">
                    <Eye className="w-3 h-3 text-cyan-400" />
                    <span>{item.views} Pembaca</span>
                  </div>
                  <div className="absolute inset-0 bg-cyan-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-cyan-300 font-bold text-xs">
                    <BookOpen className="w-4 h-4" />
                    <span>Baca Selengkapnya</span>
                  </div>
                </div>

                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <div className={`flex items-center gap-3 text-xs mb-2 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      <span className="flex items-center gap-1">
                        <CalendarDays className="w-3.5 h-3.5 text-emerald-500" />
                        {item.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-emerald-500" />
                        {item.author}
                      </span>
                    </div>

                    <h3 className={`text-base font-extrabold mb-2 transition-colors line-clamp-2 ${
                      isDark ? "text-white group-hover:text-cyan-300" : "text-slate-900 group-hover:text-emerald-600"
                    }`}>
                      {item.title}
                    </h3>

                    <p className={`text-xs leading-relaxed line-clamp-3 ${
                      isDark ? "text-slate-400" : "text-slate-600"
                    }`}>
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/40 flex items-center justify-between text-xs text-emerald-500 font-bold">
                    <span>Klik Untuk Membaca Berita</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Newspaper className={`w-16 h-16 mx-auto mb-4 ${isDark ? "text-slate-700" : "text-slate-300"}`} />
            <p className={`text-lg font-bold ${isDark ? "text-slate-300" : "text-slate-600"}`}>Berita tidak ditemukan</p>
          </div>
        )}

        {/* Modal Popup Detail Berita (Tanpa Pindah Halaman) */}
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
                    ? "bg-[#080e1c] border-cyan-500/40 text-white shadow-[0_0_60px_rgba(6,182,212,0.3)]"
                    : "bg-white border-slate-200 text-slate-900"
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header Media Image */}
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

                {/* Modal Body Article Content */}
                <div className="p-6 overflow-y-auto space-y-4 custom-scrollbar">
                  <div className={`p-3 rounded-xl border text-xs italic ${
                    isDark ? "bg-slate-950/80 border-slate-800 text-slate-300" : "bg-emerald-50/50 border-emerald-200 text-slate-700"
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

export default Berita;
