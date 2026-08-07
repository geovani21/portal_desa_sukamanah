import { motion } from "framer-motion";
import { ArrowRight, Compass, Ticket } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { heroData } from "../../data/heroData";

const Hero = () => {
  const { isDark } = useTheme();

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image - Real Village Scenery (Sawah Hijau & Latar Pegunungan) */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <img
          src={heroData.backgroundImage}
          alt="Pemandangan Alam Desa Sukamanah - Sawah Hijau & Latar Pegunungan"
          className={`absolute min-w-full min-h-full w-auto h-auto top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 object-cover transition-opacity duration-500 ${
            isDark ? "opacity-80" : "opacity-100"
          }`}
        />
        {/* Gradients to merge background with layout */}
        <div
          className={`absolute inset-0 transition-colors duration-500 ${
            isDark
              ? "bg-gradient-to-b from-[#022c16]/50 via-[#040812]/20 to-[#040812]"
              : "bg-gradient-to-b from-[#e6f4ea]/30 via-white/10 to-slate-50"
          }`}
        />
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.4))] pointer-events-none" />
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-24 md:py-32 lg:py-40 flex flex-col lg:flex-row items-center justify-between gap-12 min-h-screen">
        {/* Left Column: Text Content (Box removed, text styling with shadows added) */}
        <div className="w-full lg:w-[54%] flex flex-col items-center lg:items-start text-center lg:text-left relative z-20">
          {/* Badge Eco-Tourism */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-extrabold mb-8 border backdrop-blur-md shadow-lg ${
              isDark
                ? "bg-emerald-950/80 border-emerald-500/40 text-emerald-400"
                : "bg-emerald-50 border-emerald-200 text-emerald-700"
            }`}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            {heroData.badgeText}
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className={`text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] ${
              isDark 
                ? "text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]" 
                : "text-slate-900 drop-shadow-[0_4px_12px_rgba(255,255,255,1)]"
            }`}
          >
            {heroData.title} <br />
            <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-green-600 bg-clip-text text-transparent drop-shadow-sm">
              {heroData.titleHighlight}
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className={`mt-6 text-sm sm:text-base md:text-lg leading-relaxed ${
              isDark 
                ? "text-slate-200 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]" 
                : "text-slate-800 drop-shadow-[0_2px_8px_rgba(255,255,255,0.95)] font-semibold"
            }`}
          >
            {heroData.subtext}
          </motion.p>

          {/* CTA Buttons - Consistent Emerald */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
            className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button
              onClick={() => handleScrollTo("booking-tiket")}
              className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-xl hover:shadow-emerald-500/25 hover:-translate-y-0.5 active:translate-y-0 active:scale-98 transition-all duration-300 w-full sm:w-auto cursor-pointer"
            >
              <Ticket className="w-5 h-5" />
              Pesan Tiket & Paket
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={() => handleScrollTo("peta-wilayah")}
              className={`group inline-flex items-center justify-center gap-2.5 px-8 py-4 font-bold rounded-2xl border hover:-translate-y-0.5 active:translate-y-0 active:scale-98 transition-all duration-300 w-full sm:w-auto cursor-pointer ${
                isDark
                  ? "bg-slate-900/80 text-white border-slate-800 hover:border-emerald-500 hover:text-emerald-400"
                  : "bg-white/90 text-slate-800 border-slate-200 hover:border-emerald-500 hover:text-emerald-600"
              }`}
            >
              <Compass className="w-5 h-5" />
              Eksplor Peta Destinasi
            </button>
          </motion.div>

          {/* Highlight Stats of Tourism */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 sm:mt-16 grid grid-cols-3 gap-4 sm:gap-12 border-t border-slate-700/20 pt-6 w-full max-w-lg"
          >
            <div className="text-center lg:text-left">
              <p className="text-2xl sm:text-3xl font-extrabold text-emerald-500 drop-shadow-[0_2px_4px_rgba(255,255,255,0.4)]">3</p>
              <p className={`text-2xs sm:text-xs font-bold mt-1 uppercase tracking-wider ${isDark ? "text-slate-400" : "text-slate-800 drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]"}`}>Destinasi Utama</p>
            </div>
            <div className="text-center lg:text-left border-x border-slate-700/20 px-2 lg:px-4">
              <p className="text-2xl sm:text-3xl font-extrabold text-emerald-500 drop-shadow-[0_2px_4px_rgba(255,255,255,0.4)]">50K+</p>
              <p className={`text-2xs sm:text-xs font-bold mt-1 uppercase tracking-wider ${isDark ? "text-slate-400" : "text-slate-800 drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]"}`}>Pengunjung / Thn</p>
            </div>
            <div className="text-center lg:text-left">
              <p className="text-2xl sm:text-3xl font-extrabold text-emerald-500 drop-shadow-[0_2px_4px_rgba(255,255,255,0.4)]">4.9</p>
              <p className={`text-2xs sm:text-xs font-bold mt-1 uppercase tracking-wider ${isDark ? "text-slate-400" : "text-slate-800 drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]"}`}>Ulasan Bintang 5</p>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Floating Nature Photos */}
        <div className="w-full lg:w-[42%] flex justify-center items-center relative h-[380px] sm:h-[480px]">
          {/* Decorative glow background */}
          <div className="absolute w-[250px] sm:w-[350px] h-[250px] sm:h-[350px] bg-emerald-500/20 blur-[60px] sm:blur-[100px] rounded-full z-0" />

          {/* Main Landscape Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            whileHover={{ scale: 1.02, rotate: 0, y: -5 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
            className={`w-[260px] sm:w-[360px] h-[340px] sm:h-[440px] rounded-[32px] p-3 sm:p-4 border shadow-2xl relative z-10 select-none ${
              isDark
                ? "bg-slate-900/90 border-slate-800 text-white"
                : "bg-white border-slate-200 text-slate-800"
            }`}
          >
            <div className="w-full h-[82%] rounded-[24px] overflow-hidden relative group">
              <img
                src="https://travelspromo.com/wp-content/uploads/2019/12/Curug-7-Cilember-1200x900.jpg"
                alt="Keindahan Alam Megamendung"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-85" />
              <span className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-xs font-extrabold px-3 py-1.5 rounded-full">
                🌿 Curug Utama Sukamanah
              </span>
            </div>
            <div className="pt-3 sm:pt-4 px-1.5 flex items-center justify-between">
              <div>
                <h4 className="text-xs sm:text-sm font-black">Curug Kembar Cilember</h4>
                <p className={`text-[10px] sm:text-xs font-semibold mt-0.5 ${isDark ? "text-slate-400" : "text-slate-500"}`}>Megamendung, Bogor</p>
              </div>
              <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full">
                Destinasi Favorit
              </span>
            </div>
          </motion.div>

          {/* Overlapping Floating Card 1 (Bottom Left) */}
          <motion.div
            initial={{ opacity: 0, x: -60, y: 80, rotate: -8 }}
            animate={{ opacity: 1, x: 0, y: 0, rotate: -12 }}
            whileHover={{ scale: 1.05, rotate: -5, zIndex: 20 }}
            transition={{ duration: 0.7, type: "spring", stiffness: 100, delay: 0.2 }}
            className={`absolute bottom-[-10px] sm:bottom-0 left-0 sm:left-4 w-[130px] sm:w-[190px] h-[160px] sm:h-[240px] rounded-2xl p-2 border shadow-xl z-20 cursor-pointer ${
              isDark
                ? "bg-slate-900 border-slate-800 text-white"
                : "bg-white border-slate-200 text-slate-800"
            }`}
          >
            <div className="w-full h-[76%] rounded-xl overflow-hidden relative">
              <img
                src="https://asset.kompas.com/crops/jngDJNX3PalpLjvqwnT6C7Vh63Q=/0x35:719x515/750x500/data/photo/2021/06/03/60b8d270e96e9.jpg"
                alt="Telaga Serene Megamendung"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="pt-2 px-1 text-left">
              <h5 className="text-[10px] sm:text-xs font-black truncate">Telaga Biru</h5>
              <p className={`text-[8px] sm:text-[10px] font-medium truncate ${isDark ? "text-slate-400" : "text-slate-500"}`}>Air jernih menenangkan</p>
            </div>
          </motion.div>

          {/* Overlapping Floating Card 2 (Top Right) */}
          <motion.div
            initial={{ opacity: 0, x: 60, y: -80, rotate: 8 }}
            animate={{ opacity: 1, x: 0, y: 0, rotate: 10 }}
            whileHover={{ scale: 1.05, rotate: 5, zIndex: 20 }}
            transition={{ duration: 0.7, type: "spring", stiffness: 100, delay: 0.3 }}
            className={`absolute top-[-10px] sm:top-2 right-0 sm:right-4 w-[130px] sm:w-[190px] h-[160px] sm:h-[240px] rounded-2xl p-2 border shadow-xl z-20 cursor-pointer ${
              isDark
                ? "bg-slate-900 border-slate-800 text-white"
                : "bg-white border-slate-200 text-slate-800"
            }`}
          >
            <div className="w-full h-[76%] rounded-xl overflow-hidden relative">
              <img
                src="https://static.promediateknologi.id/crop/0x0:0x0/750x500/photo/p1/1071/2025/02/05/insta-savenet_InstagramPost_ditamanpinus_3552988267480264156-479770184.jpg"
                alt="Puncak Bukit Sukamanah"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="pt-2 px-1 text-left">
              <h5 className="text-[10px] sm:text-xs font-black truncate">Puncak Pinus</h5>
              <p className={`text-[8px] sm:text-[10px] font-medium truncate ${isDark ? "text-slate-400" : "text-slate-500"}`}>Kabut udara segar</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 animate-bounce z-10 opacity-70 pointer-events-none">
        <span className={`text-xs font-semibold uppercase tracking-widest ${isDark ? "text-slate-400" : "text-slate-600"}`}>Scroll Kebawah</span>
        <div className={`w-1 h-5 rounded-full ${isDark ? "bg-slate-400" : "bg-slate-600"}`} />
      </div>
    </section>
  );
};

export default Hero;
