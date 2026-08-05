import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Video,
  MapPin,
  Wifi,
  Search,
  Maximize2,
  X,
  Calendar,
  Clock,
  Play,
  Pause,
  Film,
  History
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { cctvDataList } from "../data/villageMapData";

const Cctv = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCctv, setSelectedCctv] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeCategory, setActiveCategory] = useState("Semua");
  const { isDark } = useTheme();

  // Date & Playback State
  const [mode, setMode] = useState("live"); // "live" | "replay"
  const [selectedDateTime, setSelectedDateTime] = useState("");
  const [isPlaying, setIsPlaying] = useState(true);
  const [playSpeed, setPlaySpeed] = useState("1x");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Generate 5 past days dynamically
  const getPastDays = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 0; i <= 5; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      
      let label = "";
      if (i === 0) label = "Hari Ini";
      else if (i === 1) label = "Kemarin";
      else label = `${i} Hari Lalu`;

      const dayName = d.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
      const isoDate = new Date(d.getTime() - d.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10);

      days.push({
        id: `day-${i}`,
        label: `${label} (${dayName})`,
        value: `${isoDate}T10:30`,
        daysAgo: i
      });
    }
    return days;
  };

  const categories = ["Semua", ...new Set(cctvDataList.map((item) => item.rw))];

  const filteredCctv = cctvDataList.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.rw.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      activeCategory === "Semua" || item.rw === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const openCctvModal = (item) => {
    setSelectedCctv(item);
    setMode("live");
    const now = new Date();
    const localIso = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 16);
    setSelectedDateTime(localIso);
    setIsPlaying(true);
  };

  const closeModal = () => setSelectedCctv(null);

  const handleSelectQuickDay = (dayObj) => {
    if (dayObj.daysAgo === 0) {
      setMode("live");
    } else {
      setMode("replay");
      setSelectedDateTime(dayObj.value);
    }
  };

  const formattedDisplayDate = () => {
    if (mode === "live" || !selectedDateTime) {
      return currentTime.toLocaleString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }) + " WIB";
    }
    const d = new Date(selectedDateTime);
    return d.toLocaleString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }) + " WIB (REPLAY ARSIP)";
  };

  return (
    <section className={`py-16 md:py-24 min-h-screen transition-all duration-500 ${
      isDark
        ? "bg-[#040812] text-white"
        : "bg-gradient-to-b from-emerald-50/40 via-slate-50 to-white text-slate-900"
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header - Identical to UMKM */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold mb-3 border ${
            isDark ? "bg-emerald-950/80 border-emerald-500/40 text-emerald-400" : "bg-emerald-100 border-emerald-200 text-emerald-700"
          }`}>
            <Video className="w-3.5 h-3.5" />
            <span>Kamera Pemantauan Publik ({cctvDataList.length} Kamera Live)</span>
          </div>

          <h1 className={`text-2xl md:text-3xl lg:text-4xl font-extrabold mb-3 ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Pemantauan <span className="text-emerald-600">CCTV Live Desa Sukamanah</span>
          </h1>
          <p className={`text-sm md:text-base max-w-2xl mx-auto ${
            isDark ? "text-slate-400" : "text-slate-600"
          }`}>
            Pantau 5 titik kamera pemantau keamanan wilayah di RW 01 s/d RW 05 secara siaran langsung maupun pemutaran arsip rekaman.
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
              placeholder="Cari nama kamera, lokasi, atau RW..."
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
                      ? "bg-emerald-500 text-black border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.4)]"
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

        {/* Grid CCTV Cards */}
        {filteredCctv.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {filteredCctv.map((item, index) => {
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => openCctvModal(item)}
                  className={`group rounded-2xl overflow-hidden border transition-all duration-300 relative cursor-pointer flex flex-col ${
                    isDark
                      ? "bg-[#091122] border-cyan-900/50 hover:border-cyan-400 text-white shadow-xl"
                      : "bg-white border-slate-200/90 hover:border-emerald-500 text-slate-900 shadow-md hover:shadow-xl"
                  }`}
                >
                  <div className="relative aspect-[16/9] bg-black overflow-hidden">
                    <img
                      src={item.streamUrl}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                    />

                    {/* Live Badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-red-600/90 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow-lg border border-red-400/40">
                      <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                      LIVE 1080P
                    </div>

                    {/* Status Badge */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-emerald-500/80 backdrop-blur-md text-white border border-emerald-400/40">
                      <Wifi className="w-3 h-3" />
                      Online
                    </div>

                    {/* Hover Click Overlay */}
                    <div className="absolute inset-0 bg-cyan-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-cyan-300 font-bold text-xs">
                      <Maximize2 className="w-5 h-5" />
                      <span>Buka Layar Penuh & Replay Arsip</span>
                    </div>

                    {/* Live Timestamp on Video */}
                    <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md text-cyan-400 text-[10px] px-2.5 py-1 rounded font-mono border border-cyan-900/60">
                      {currentTime.toLocaleTimeString("id-ID")} • CAM-{item.id.slice(-2)}
                    </div>
                  </div>

                  <div className={`p-4 border-t flex items-center justify-between ${
                    isDark ? "border-cyan-900/50 bg-[#060b17]" : "border-slate-100 bg-white"
                  }`}>
                    <div>
                      <h3 className={`text-sm font-extrabold transition-colors ${
                        isDark ? "text-white group-hover:text-cyan-300" : "text-slate-900 group-hover:text-emerald-600"
                      }`}>
                        {item.name}
                      </h3>
                      <p className={`text-xs flex items-center gap-1 mt-0.5 ${
                        isDark ? "text-slate-400" : "text-slate-500"
                      }`}>
                        <MapPin className="w-3 h-3 text-cyan-500" />
                        <span>{item.description}</span>
                      </p>
                    </div>
                    <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg border ${
                      isDark
                        ? "text-cyan-400 bg-cyan-950/60 border-cyan-900/60"
                        : "text-emerald-700 bg-emerald-50 border-emerald-200"
                    }`}>
                      {item.rw}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <Video className={`w-16 h-16 mx-auto mb-4 ${isDark ? "text-slate-700" : "text-slate-300"}`} />
            <p className={`text-lg font-bold ${isDark ? "text-slate-300" : "text-slate-600"}`}>Kamera CCTV tidak ditemukan</p>
          </div>
        )}
      </div>

      {/* Fullscreen Video Modal */}
      <AnimatePresence>
        {selectedCctv && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-6"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#080e1b] border border-cyan-500/40 rounded-2xl max-w-5xl w-full overflow-hidden shadow-[0_0_60px_rgba(6,182,212,0.3)] text-white relative flex flex-col"
            >
              {/* Modal Topbar Header */}
              <div className="p-3.5 sm:p-4 bg-[#040812] border-b border-cyan-900/60 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-cyan-300 leading-tight">
                      {selectedCctv.name}
                    </h3>
                    <p className="text-[11px] text-gray-400">{selectedCctv.description} • {selectedCctv.rw}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={closeModal}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* DATE & TIME CONTROLLER BAR */}
              <div className="p-3 bg-[#060c18] border-b border-cyan-900/60 space-y-2.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setMode("live")}
                      className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all border ${
                        mode === "live"
                          ? "bg-red-600 border-red-400 text-white shadow-[0_0_12px_rgba(239,68,68,0.5)]"
                          : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                      ● LIVE SIARAN LANGSUNG
                    </button>

                    <button
                      onClick={() => setMode("replay")}
                      className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all border ${
                        mode === "replay"
                          ? "bg-amber-600 border-amber-400 text-white shadow-[0_0_12px_rgba(217,119,6,0.5)]"
                          : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
                      }`}
                    >
                      <Film className="w-3.5 h-3.5" />
                      REPLAY ARSIP REKAMAN
                    </button>
                  </div>

                  <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-cyan-900/60">
                    <Calendar className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span className="text-gray-400 text-[11px] font-semibold">Pilih Tanggal:</span>
                    <input
                      type="datetime-local"
                      value={selectedDateTime}
                      onChange={(e) => {
                        setSelectedDateTime(e.target.value);
                        setMode("replay");
                      }}
                      className="bg-transparent text-white text-xs font-mono focus:outline-none cursor-pointer border-b border-cyan-500/40 px-1 py-0.5"
                    />
                  </div>
                </div>

                {/* QUICK PAST DAYS CHIPS */}
                <div className="flex items-center gap-2 pt-1 border-t border-cyan-950/80 overflow-x-auto custom-scrollbar pb-1">
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1 flex-shrink-0">
                    <History className="w-3 h-3" />
                    Pilihan Hari Ke Belakang:
                  </span>
                  <div className="flex items-center gap-1.5 flex-nowrap">
                    {getPastDays().map((day) => {
                      const isSelected =
                        mode === "replay" &&
                        selectedDateTime.startsWith(day.value.slice(0, 10));
                      const isLiveSelected = mode === "live" && day.daysAgo === 0;

                      return (
                        <button
                          key={day.id}
                          onClick={() => handleSelectQuickDay(day)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex-shrink-0 transition-all border ${
                            isSelected || isLiveSelected
                              ? "bg-cyan-500 text-black font-extrabold border-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.4)]"
                              : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          {day.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Main Fullscreen Video Viewport */}
              <div className="relative aspect-[16/9] bg-black overflow-hidden">
                <img
                  src={selectedCctv.streamUrl}
                  alt={selectedCctv.name}
                  className={`w-full h-full object-cover transition-filter duration-500 ${
                    mode === "replay" ? "filter sepia-[0.35] contrast-125" : ""
                  }`}
                />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-cyan-300 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded border border-cyan-500/30 shadow-lg">
                  <div className="flex items-center gap-2">
                    {mode === "live" ? (
                      <span className="text-red-400 font-bold flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                        LIVE
                      </span>
                    ) : (
                      <span className="text-amber-400 font-bold flex items-center gap-1">
                        <Film className="w-3.5 h-3.5" />
                        PLAYBACK REPLAY
                      </span>
                    )}
                    <span className="text-gray-400">|</span>
                    <span className="text-white font-bold">{formattedDisplayDate()}</span>
                  </div>
                  <span className="hidden sm:inline text-cyan-400 font-bold">
                    CAM-{selectedCctv.id.slice(-2)} • 1080P HD
                  </span>
                </div>

                {mode === "replay" && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-16 h-16 rounded-full bg-black/60 backdrop-blur-md border border-amber-500/50 flex items-center justify-center text-amber-400 shadow-[0_0_30px_rgba(217,119,6,0.4)]">
                      {isPlaying ? <Play className="w-8 h-8 ml-1 animate-pulse" /> : <Pause className="w-8 h-8" />}
                    </div>
                  </div>
                )}
              </div>

              {mode === "replay" && (
                <div className="p-3 bg-[#050a14] border-t border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold flex items-center gap-1"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      <span>{isPlaying ? "Pause" : "Play"}</span>
                    </button>
                    <div className="flex items-center gap-1 text-slate-400 font-mono text-[11px] bg-slate-900 px-2 py-1 rounded">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>Speed:</span>
                      {["1x", "2x", "4x"].map((sp) => (
                        <button
                          key={sp}
                          onClick={() => setPlaySpeed(sp)}
                          className={`px-1.5 py-0.5 rounded font-bold ${
                            playSpeed === sp ? "bg-amber-500 text-black" : "hover:text-white"
                          }`}
                        >
                          {sp}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="w-full sm:w-1/2 flex items-center gap-2">
                    <span className="text-[10px] font-mono text-amber-400">00:00</span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      defaultValue={60}
                      className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                    <span className="text-[10px] font-mono text-amber-400">23:59</span>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Cctv;
