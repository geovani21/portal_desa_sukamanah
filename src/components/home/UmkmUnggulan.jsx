import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { User, ChevronRight, X, ExternalLink, MessageCircle } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { getInitialUmkmData } from "../../data/umkmData";

const UmkmUnggulan = () => {
  const { isDark } = useTheme();

  const approvedUmkmList = getInitialUmkmData().filter(item => item.status === "Disetujui");

  const categories = ["Semua", ...new Set(approvedUmkmList.map((item) => item.category))];
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [selectedUmkm, setSelectedUmkm] = useState(null);

  const filteredUmkm =
    activeCategory === "Semua"
      ? approvedUmkmList
      : approvedUmkmList.filter((item) => item.category === activeCategory);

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
      isDark ? "bg-[#040812] text-white" : "bg-white text-gray-900"
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row justify-between items-center mb-8 md:mb-10"
        >
          <div className="text-center sm:text-left">
            <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>
              UMKM <span className="text-emerald-600">Unggulan</span>
            </h2>
            <p className={`text-sm md:text-base ${isDark ? "text-slate-400" : "text-gray-600"}`}>
              Produk lokal berkualitas dari Desa Sukamanah
            </p>
          </div>
          <Link
            to="/umkm"
            className="group inline-flex items-center gap-2 mt-4 sm:mt-0 text-emerald-500 font-semibold hover:text-emerald-400 transition-colors duration-200 text-sm"
          >
            Lihat Semua UMKM
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>

        {/* Filter Kategori */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-10"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all duration-300 ${
                activeCategory === category
                  ? "bg-emerald-600 text-white shadow-md"
                  : isDark
                  ? "bg-slate-900 text-slate-300 hover:bg-slate-800"
                  : "bg-gray-100 text-gray-700 hover:bg-emerald-100 hover:text-emerald-600"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Grid UMKM */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          >
            {filteredUmkm.slice(0, 4).map((item, index) => (
              <motion.div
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
                className={`group rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border ${
                  isDark
                    ? "bg-slate-900 border-slate-800 hover:border-emerald-500/40 text-white"
                    : "bg-white border-gray-100 hover:border-emerald-200 text-gray-900"
                }`}
              >
                <div className="block cursor-pointer" onClick={() => setSelectedUmkm(item)}>
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-emerald-600/90 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
                      {item.category}
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className={`text-lg font-bold mb-1 transition-colors duration-300 line-clamp-1 ${
                      isDark ? "text-white group-hover:text-emerald-400" : "text-gray-900 group-hover:text-emerald-600"
                    }`}>
                      {item.name}
                    </h3>
                    <div className={`flex items-center gap-1.5 text-sm mb-2 ${isDark ? "text-slate-400" : "text-gray-500"}`}>
                      <User className="w-3.5 h-3.5" />
                      <span>{item.owner}</span>
                    </div>
                    <p className={`text-sm leading-relaxed mb-4 line-clamp-2 ${isDark ? "text-slate-400" : "text-gray-600"}`}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default UmkmUnggulan;