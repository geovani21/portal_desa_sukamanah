import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import desaMapImage from "../../assets/desa-sukamanah.jpg";
import {
  X,
  MapPin,
  Clock,
  Bell,
  Camera,
  Radio,
  Building2,
  CheckCircle2,
  Calendar,
  Film,
  Play,
  Pause,
  History,
  Power,
  Check,
  ShieldAlert
} from "lucide-react";

const PopupMap = ({ data, type = "fasilitas", onClose, alarmStatuses = {}, onToggleAlarm = () => {}, isAdminMode = false }) => {
  const [cctvTime, setCctvTime] = useState("");
  const [cctvMode, setCctvMode] = useState("live"); // "live" | "replay"
  const [selectedDateTime, setSelectedDateTime] = useState("");
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCctvTime(now.toTimeString().split(" ")[0] + " WIB");
      if (!selectedDateTime) {
        const localIso = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
          .toISOString()
          .slice(0, 16);
        setSelectedDateTime(localIso);
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!data) return null;

  const isAlarm = type === "alarm" || data.category === "Titik Alarm Warga";
  const isPolygon = type === "polygon" || data.points;
  const isCCTV = data.deviceType === "CCTV" || data.category === "CCTV";

  // Dynamic Alarm Status
  const currentAlarmStatus = isAlarm ? (alarmStatuses[data.id] || data.status || "AKTIF") : "NONAKTIF";
  const isAlarmActive = currentAlarmStatus === "AKTIF";

  const getPastDays = () => {
    const days = [];
    const today = new Date();
    for (let i = 0; i <= 4; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      let label = i === 0 ? "Hari Ini" : i === 1 ? "Kemarin" : `${i} Hari Lalu`;
      const dateName = d.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
      const isoDate = new Date(d.getTime() - d.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10);
      days.push({ id: `pday-${i}`, label: `${label} (${dateName})`, value: `${isoDate}T10:30`, daysAgo: i });
    }
    return days;
  };

  const handleSelectQuickDay = (dayObj) => {
    if (dayObj.daysAgo === 0) {
      setCctvMode("live");
    } else {
      setCctvMode("replay");
      setSelectedDateTime(dayObj.value);
    }
  };

  const getFormattedDateDisplay = () => {
    if (cctvMode === "live" || !selectedDateTime) {
      return `REC [${cctvTime}]`;
    }
    const d = new Date(selectedDateTime);
    return `PLAYBACK [${d.toLocaleDateString("id-ID")} ${d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}]`;
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-[#02050e]/80 backdrop-blur-md" />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-lg bg-[#080e1c] rounded-2xl border border-cyan-500/30 overflow-hidden shadow-2xl text-white select-none"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-20 w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Content Body */}
          <div className="p-5">
            {/* CCTV Live Stream & Replay Modal */}
            {isCCTV ? (
              <div className="space-y-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                    <Camera className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white leading-tight">
                      {data.name}
                    </h3>
                    <p className="text-[11px] text-cyan-400 flex items-center gap-1.5 mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      {cctvMode === "live" ? "LIVE FEED" : "REPLAY ARSIP"} • {data.rw || "Desa Sukamanah"}
                    </p>
                  </div>
                </div>

                {/* DATE & TIME CONTROLLER BAR IN POPUP */}
                <div className="p-2.5 bg-black/60 rounded-xl border border-cyan-900/60 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setCctvMode("live")}
                        className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                          cctvMode === "live"
                            ? "bg-red-600 text-white"
                            : "bg-white/5 text-gray-400 hover:text-white"
                        }`}
                      >
                        ● LIVE
                      </button>
                      <button
                        onClick={() => setCctvMode("replay")}
                        className={`px-2.5 py-1 rounded text-[10px] font-bold flex items-center gap-1 ${
                          cctvMode === "replay"
                            ? "bg-amber-600 text-white"
                            : "bg-white/5 text-gray-400 hover:text-white"
                        }`}
                      >
                        <Film className="w-3 h-3" />
                        REPLAY
                      </button>
                    </div>

                    <div className="flex items-center gap-1 text-[11px]">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <input
                        type="datetime-local"
                        value={selectedDateTime}
                        onChange={(e) => {
                          setSelectedDateTime(e.target.value);
                          setCctvMode("replay");
                        }}
                        className="bg-transparent text-white font-mono text-[10px] focus:outline-none cursor-pointer border-b border-cyan-500/40 px-1"
                      />
                    </div>
                  </div>

                  {/* Quick Past Days Buttons */}
                  <div className="flex items-center gap-1 overflow-x-auto custom-scrollbar pt-1 border-t border-cyan-900/40">
                    <History className="w-3 h-3 text-amber-400 flex-shrink-0" />
                    {getPastDays().map((day) => {
                      const isSelected =
                        cctvMode === "replay" &&
                        selectedDateTime.startsWith(day.value.slice(0, 10));
                      const isLiveSelected = cctvMode === "live" && day.daysAgo === 0;

                      return (
                        <button
                          key={day.id}
                          onClick={() => handleSelectQuickDay(day)}
                          className={`px-2 py-0.5 rounded text-[10px] font-medium flex-shrink-0 border transition-all ${
                            isSelected || isLiveSelected
                              ? "bg-cyan-500 text-black font-extrabold border-cyan-400"
                              : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10"
                          }`}
                        >
                          {day.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Simulated CCTV Screen Viewport */}
                <div className="relative w-full h-52 rounded-xl overflow-hidden border border-cyan-500/40 bg-black shadow-inner flex items-center justify-center">
                  <img
                    src={desaMapImage}
                    alt="CCTV Stream Preview"
                    className={`w-full h-full object-cover filter contrast-125 saturate-150 ${
                      cctvMode === "replay" ? "sepia-[0.3]" : ""
                    }`}
                  />

                  {/* HUD Info Header */}
                  <div className="absolute top-2 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-emerald-400 bg-black/60 backdrop-blur-sm px-2 py-1 rounded border border-emerald-500/30">
                    <span className="flex items-center gap-1 font-bold">
                      {cctvMode === "live" ? (
                        <Radio className="w-3 h-3 text-red-500 animate-pulse" />
                      ) : (
                        <Film className="w-3 h-3 text-amber-400" />
                      )}
                      {getFormattedDateDisplay()}
                    </span>
                    <span>CAM-{data.id ? data.id.slice(-2) : "01"} • 1080P HD</span>
                  </div>

                  {/* Play Pause Button if Replay */}
                  {cctvMode === "replay" && (
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="absolute w-10 h-10 rounded-full bg-black/60 border border-amber-400/50 flex items-center justify-center text-amber-400 backdrop-blur-md shadow-lg"
                    >
                      {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-gray-400 bg-white/5 p-2.5 rounded-xl border border-white/5">
                  <span>Status Kamera: <strong className="text-emerald-400">Normal / Online</strong></span>
                  <span className="text-cyan-400 font-mono">FPS: 30</span>
                </div>
              </div>
            ) : isAlarm ? (
              /* Emergency Alarm Modal with Live Toggle Controls */
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${
                    isAlarmActive
                      ? "bg-red-600/20 border-red-500/40 text-red-500"
                      : "bg-emerald-600/20 border-emerald-500/40 text-emerald-400"
                  }`}>
                    {isAlarmActive ? (
                      <Bell className="w-5 h-5 animate-bounce" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {data.name}
                    </h3>
                    <p className={`text-xs font-bold flex items-center gap-1.5 ${
                      isAlarmActive ? "text-red-400" : "text-emerald-400"
                    }`}>
                      <span className={`w-2 h-2 rounded-full ${isAlarmActive ? "bg-red-500 animate-ping" : "bg-emerald-400"}`} />
                      STATUS: {isAlarmActive ? "🚨 DARURAT AKTIF" : "✅ AMAN / NONAKTIF"} • {data.rw}
                    </p>
                  </div>
                </div>

                <div className={`border rounded-xl p-3.5 space-y-2 ${
                  isAlarmActive
                    ? "bg-red-950/30 border-red-800/40"
                    : "bg-emerald-950/20 border-emerald-800/40"
                }`}>
                  <p className="text-xs text-gray-300">
                    {isAlarmActive
                      ? `Tombol panic button darurat sedang AKTIF di wilayah ${data.rw}. Petugas dan Linmas siaga.`
                      : `Lokasi ${data.rw} dalam kondisi aman / normal. Alarm darurat dimatikan.`}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-400 pt-1 border-t border-white/10">
                    <span>Waktu Laporan:</span>
                    <span className="font-mono text-cyan-300">{data.time || "10:18 WIB"}</span>
                  </div>
                </div>

                {/* Primary Action Controls: Activate / Deactivate Toggle */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {isAdminMode ? (
                    <>
                      <button
                        onClick={() => onToggleAlarm(data.id)}
                        className={`py-2.5 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all shadow-lg ${
                          isAlarmActive
                            ? "bg-emerald-600 hover:bg-emerald-550 text-white shadow-emerald-900/40"
                            : "bg-red-600 hover:bg-red-550 text-white shadow-red-900/40"
                        }`}
                      >
                        {isAlarmActive ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>MATIKAN ALARM</span>
                          </>
                        ) : (
                          <>
                            <Power className="w-4 h-4" />
                            <span>AKTIFKAN ALARM</span>
                          </>
                        )}
                      </button>

                      <a
                        href="tel:08123456789"
                        className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-gray-200 text-xs font-bold transition-all flex items-center justify-center gap-2 border border-white/10"
                      >
                        <ShieldAlert className="w-4 h-4 text-amber-400" />
                        <span>Hubungi Linmas RW</span>
                      </a>
                    </>
                  ) : (
                    <a
                      href="tel:08123456789"
                      className="col-span-1 sm:col-span-2 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-gray-200 text-xs font-bold transition-all flex items-center justify-center gap-2 border border-white/10"
                    >
                      <ShieldAlert className="w-4 h-4 text-amber-400" />
                      <span>Hubungi Linmas RW</span>
                    </a>
                  )}
                </div>
              </div>
            ) : isPolygon ? (
              /* RW Area Polygon Modal */
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl border flex items-center justify-center"
                    style={{
                      backgroundColor: `${data.color}25`,
                      borderColor: data.color,
                    }}
                  >
                    <MapPin className="w-5 h-5" style={{ color: data.color }} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      Wilayah {data.id}
                    </h3>
                    <p className="text-xs text-gray-400">{data.name}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                    <p className="text-[10px] text-gray-400 uppercase font-semibold">Total Penduduk</p>
                    <p className="text-lg font-bold text-white mt-0.5">
                      {data.population ? data.population.toLocaleString("id-ID") : "1.200"} Jiwa
                    </p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                    <p className="text-[10px] text-gray-400 uppercase font-semibold">Ketua RW</p>
                    <p className="text-sm font-bold text-cyan-300 mt-1 truncate">
                      {data.head || "Bpk. Suryana"}
                    </p>
                  </div>
                </div>

                <div className="bg-white/5 p-3 rounded-xl border border-white/5 text-xs text-gray-300 space-y-1.5">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Layanan Ronda RW & Pos Security Aktif</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Tersambung ke Pusat Jaringan Smart Village</span>
                  </p>
                </div>
              </div>
            ) : (
              /* Regular Facility Asset Modal */
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl border flex items-center justify-center"
                    style={{
                      backgroundColor: `${data.color}25`,
                      borderColor: data.color,
                    }}
                  >
                    <Building2 className="w-5 h-5" style={{ color: data.color }} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {data.name}
                    </h3>
                    <p className="text-xs text-cyan-400">{data.category} • {data.rw}</p>
                  </div>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/5">
                  {data.description || "Fasilitas umum resmi Desa Sukamanah."}
                </p>

                <div className="space-y-2 text-xs text-gray-400">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Lokasi: {data.rw || "Desa Sukamanah"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Status Operasional: <span className="text-emerald-400 font-semibold">Terbuka / Aktif</span></span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PopupMap;
