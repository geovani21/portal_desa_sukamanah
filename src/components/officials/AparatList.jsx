import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Users, Phone, ShieldCheck, BadgeCheck } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { getInitialAparatData } from "../../data/adminData";

const AparatList = () => {
  const { isDark } = useTheme();
  const [searchTerm, setSearchTerm] = useState("");
  const aparatData = getInitialAparatData();

  const filteredAparat = aparatData.filter((item) => {
    return (
      item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.jabatan.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.4,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section className={`py-16 md:py-24 min-h-screen transition-colors duration-500 ${
      isDark ? "bg-[#040812] text-white" : "bg-white text-gray-900"
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold mb-3 border bg-emerald-500/10 border-emerald-500/30 text-emerald-500">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Pemerintahan Desa Terstruktur ({aparatData.length} Aparat Desa)</span>
          </div>

          <h1 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-3 ${isDark ? "text-white" : "text-gray-900"}`}>
            Struktur <span className="text-green-600">Aparat Pemerintahan Desa</span>
          </h1>
          <p className={`text-sm md:text-base max-w-2xl mx-auto ${isDark ? "text-slate-400" : "text-gray-600"}`}>
            Perangkat Desa Sukamanah yang melayani masyarakat secara profesional, terbuka, dan transparan.
          </p>
          <div className="w-20 h-1 bg-green-600 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="max-w-md mx-auto mb-10"
        >
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari perangkat desa berdasarkan nama atau jabatan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm transition-all outline-none ${
                isDark
                  ? "bg-slate-900 border-slate-800 text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500"
                  : "bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-green-500"
              }`}
            />
          </div>
        </motion.div>

        {/* Grid Aparat dengan Aspek Rasio Foto 3:4 */}
        {filteredAparat.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {filteredAparat.map((item, index) => (
              <motion.div
                key={item.id}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-30px" }}
                variants={cardVariants}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.2 },
                }}
                className={`rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border ${
                  isDark
                    ? "bg-slate-900 border-slate-800 text-white hover:border-emerald-500/40"
                    : "bg-white border-gray-100 text-gray-900 hover:border-green-200"
                }`}
              >
                <div className="p-0">
                  {/* Aspect Ratio 3:4 */}
                  <div className="relative aspect-[3/4] bg-gray-800 overflow-hidden">
                    <img
                      src={item.foto || "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=533&fit=crop&crop=center"}
                      alt={item.nama}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <div className="absolute top-3 left-3 bg-green-600 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-md shadow flex items-center gap-1">
                      <BadgeCheck className="w-3.5 h-3.5" />
                      <span>Rangking #{item.ranking}</span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-base font-bold text-white drop-shadow">
                        {item.nama}
                      </h3>
                      <p className="text-xs text-emerald-400 font-bold">
                        {item.jabatan}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 flex items-center justify-between border-t border-slate-800/40 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <Phone className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{item.telepon}</span>
                    </div>
                    <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 font-bold rounded border border-emerald-500/20 text-[10px]">
                      {item.status}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">Perangkat desa tidak ditemukan</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default AparatList;
