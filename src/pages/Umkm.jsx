import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Store, User, MapPin, Search, X, ExternalLink, MessageCircle, ShoppingBag } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { umkmDataList } from "../data/umkmData";

const Umkm = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [selectedUmkm, setSelectedUmkm] = useState(null);
  const { isDark } = useTheme();

  const categories = ["Semua", ...new Set(umkmDataList.map((item) => item.category))];

  const filteredUmkm = umkmDataList.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      activeCategory === "Semua" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className={`py-16 md:py-24 min-h-screen transition-all duration-500 ${
      isDark
        ? "bg-[#040812] text-white"
        : "bg-gradient-to-b from-green-50/60 via-slate-50 to-white text-slate-900"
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
            isDark ? "bg-emerald-950/80 border-emerald-500/40 text-emerald-400" : "bg-green-100 border-green-200 text-green-700"
          }`}>
            <Store className="w-3.5 h-3.5" />
            <span>Katalog Komoditas Lokal (Tersinkronisasi Data)</span>
          </div>

          <h1 className={`text-2xl md:text-3xl lg:text-4xl font-extrabold mb-3 ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Katalog <span className="text-green-600">UMKM Desa Sukamanah</span>
          </h1>
          <p className={`text-sm md:text-base max-w-2xl mx-auto ${
            isDark ? "text-slate-400" : "text-slate-600"
          }`}>
            Dukung perekonomian warga desa dengan menjelajahi dan mempromosikan produk-produk unggulan lokal.
          </p>
          <div className="w-20 h-1 bg-green-600 mx-auto mt-4 rounded-full" />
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
              placeholder="Cari nama UMKM, pemilik, atau produk..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border transition-all outline-none ${
                isDark
                  ? "bg-slate-900 border-slate-800 text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500"
                  : "bg-white border-slate-200 text-slate-900 placeholder-slate-400 shadow-sm focus:ring-2 focus:ring-green-500"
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
                      ? "bg-emerald-500 text-black border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                      : "bg-green-600 text-white border-green-600 shadow-md"
                    : isDark
                    ? "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-green-50 hover:text-green-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid Cards */}
        {filteredUmkm.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {filteredUmkm.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedUmkm(item)}
                className={`group rounded-2xl overflow-hidden border transition-all duration-300 relative cursor-pointer flex flex-col ${
                  isDark
                    ? "bg-[#091122] border-cyan-900/50 hover:border-cyan-400 text-white shadow-xl"
                    : "bg-white border-slate-200/90 hover:border-green-500 text-slate-900 shadow-md hover:shadow-xl"
                }`}
              >
                <div className="relative aspect-[16/9] bg-black overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                  />

                  <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-green-600/90 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-lg border border-green-400/40">
                    <ShoppingBag className="w-3 h-3" />
                    {item.category}
                  </div>

                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-emerald-500/80 backdrop-blur-md text-white border border-emerald-400/40">
                    <MapPin className="w-3 h-3" />
                    {item.rw}
                  </div>

                  <div className="absolute inset-0 bg-cyan-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-cyan-300 font-bold text-xs">
                    <span>Lihat Detail Produk UMKM</span>
                  </div>
                </div>

                <div className={`p-4 border-t flex items-center justify-between ${
                  isDark ? "border-cyan-900/50 bg-[#060b17]" : "border-slate-100 bg-white"
                }`}>
                  <div>
                    <h3 className={`text-sm font-extrabold transition-colors ${
                      isDark ? "text-white group-hover:text-cyan-300" : "text-slate-900 group-hover:text-green-600"
                    }`}>
                      {item.name}
                    </h3>
                    <p className={`text-xs flex items-center gap-1 mt-0.5 ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}>
                      <User className="w-3 h-3 text-cyan-500" />
                      <span>{item.owner} • {item.location}</span>
                    </p>
                  </div>

                  <a
                    href={item.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                      isDark
                        ? "bg-emerald-500 hover:bg-emerald-400 text-black shadow-md"
                        : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md"
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WA</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Store className={`w-16 h-16 mx-auto mb-4 ${isDark ? "text-slate-700" : "text-slate-300"}`} />
            <p className={`text-lg font-bold ${isDark ? "text-slate-300" : "text-slate-600"}`}>UMKM tidak ditemukan</p>
          </div>
        )}

        {/* Modal Detail UMKM */}
        <AnimatePresence>
          {selectedUmkm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
              onClick={() => setSelectedUmkm(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className={`rounded-2xl max-w-xl w-full overflow-hidden border shadow-2xl ${
                  isDark
                    ? "bg-[#080e1c] border-cyan-500/40 text-white shadow-[0_0_60px_rgba(6,182,212,0.3)]"
                    : "bg-white border-slate-200 text-slate-900"
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative aspect-[16/9]">
                  <img
                    src={selectedUmkm.image}
                    alt={selectedUmkm.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <button
                    onClick={() => setSelectedUmkm(null)}
                    className="absolute top-3 right-3 w-8 h-8 bg-black/60 rounded-full flex items-center justify-center text-white hover:bg-black transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <span className="bg-green-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full mb-1 inline-block">
                      {selectedUmkm.category}
                    </span>
                    <h3 className="text-xl font-bold">{selectedUmkm.name}</h3>
                    <p className="text-xs text-emerald-400 font-semibold">{selectedUmkm.owner} • {selectedUmkm.rw}</p>
                  </div>
                </div>

                <div className="p-5 space-y-4 text-xs">
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Deskripsi Produk</h4>
                    <p className={`text-xs leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                      {selectedUmkm.description}
                    </p>
                  </div>

                  <div className={`p-3 rounded-xl border flex items-center gap-2 ${
                    isDark ? "bg-slate-950 border-slate-800 text-slate-300" : "bg-slate-50 border-slate-200 text-slate-700"
                  }`}>
                    <MapPin className="w-4 h-4 text-red-500 flex-shrink-0" />
                    <span>Alamat Lokasi: <strong>{selectedUmkm.location} ({selectedUmkm.rw})</strong></span>
                  </div>

                  <a
                    href={selectedUmkm.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                      isDark
                        ? "bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg"
                        : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md"
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Hubungi Penjual via WhatsApp</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Umkm;
