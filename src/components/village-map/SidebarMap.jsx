import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  AlertCircle,
  Check,
  Building2,
  TreePine,
  GraduationCap,
  Users,
  Camera,
  Shield,
  Lightbulb,
  MapPin,
  Layers,
  ChevronLeft,
  Radio,
  Search,
  X,
  Crosshair,
  Sun,
  Moon,
  Power
} from "lucide-react";
import { mapMarkers, alarmPoints, rwPolygons } from "../../data/villageMapData";

const SidebarMap = ({
  isOpen,
  onToggle,
  layers,
  onLayerToggle,
  onEmergencyClick,
  searchQuery,
  onSearchChange,
  onSelectMarker,
  onSelectAlarm,
  activeCategoryFilter,
  onCategoryFilterChange,
  mapTheme,
  onToggleTheme,
  alarmStatuses = {},
  onToggleAlarm = () => {},
  onActivateAllAlarms = () => {},
  onDeactivateAllAlarms = () => {},
  isAdminMode = false
}) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const isLight = mapTheme === "light";

  // Dynamic active alarm count
  const activeAlarmCount = alarmPoints.filter(
    (a) => (alarmStatuses[a.id] || "AKTIF") === "AKTIF"
  ).length;

  const asetCount = mapMarkers.filter((m) => m.category === "Aset Desa").length;
  const perangkatCount = mapMarkers.filter((m) => m.category === "Perangkat Desa").length;

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className={`lg:hidden fixed top-4 left-4 z-50 w-11 h-11 rounded-xl flex items-center justify-center border shadow-lg transition-all ${
          isLight
            ? "bg-white text-slate-800 border-slate-300 shadow-slate-200"
            : "bg-[#091326]/90 backdrop-blur-md text-cyan-400 border-cyan-500/40 shadow-[0_0_20px_rgba(6,182,212,0.3)]"
        }`}
      >
        <Layers className="w-5 h-5" />
      </button>

      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Main Sidebar Panel */}
      <motion.aside
        initial={false}
        animate={{
          x: isOpen || window.innerWidth >= 1024 ? 0 : -360,
          width: 330,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 280 }}
        className={`fixed lg:relative z-40 h-full rounded-2xl overflow-hidden flex flex-col transition-all duration-300 select-none ${
          isLight
            ? "bg-white/95 backdrop-blur-2xl border border-slate-200 text-slate-800 shadow-xl"
            : "bg-gradient-to-b from-[#091122]/95 via-[#070d1a]/95 to-[#040812]/95 backdrop-blur-2xl border border-cyan-950/80 text-white shadow-[0_0_40px_rgba(0,0,0,0.8)]"
        } ${isMobileOpen ? "left-0" : "-left-[360px] lg:left-0"} top-0`}
      >
        {/* Top Accent Strip */}
        <div className={`h-1 w-full ${isLight ? "bg-gradient-to-r from-emerald-600 via-teal-500 to-green-600" : "bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]"}`} />

        <div className="p-4 overflow-y-auto space-y-4 custom-scrollbar flex-1">
          {/* Header Section */}
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h2 className={`text-xl font-extrabold tracking-tight leading-tight ${isLight ? "text-slate-900" : "text-white"}`}>
                  Peta Desa Sukamanah
                </h2>
                <p className={`text-xs font-semibold mt-1 flex items-center gap-1.5 ${isLight ? "text-emerald-600" : "text-emerald-400"}`}>
                  <span className={`w-2 h-2 rounded-full animate-ping ${isLight ? "bg-emerald-600" : "bg-emerald-400"}`} />
                  Kec. Megamendung • <span className={isLight ? "text-slate-500 font-normal" : "text-emerald-300/80 font-normal"}>Bogor</span>
                </p>
                <div className={`text-[10px] inline-block font-extrabold mt-2 px-2.5 py-1 rounded-lg border ${
                  isLight
                    ? "bg-slate-100 border-slate-200 text-slate-700"
                    : "bg-cyan-950/40 border-cyan-800/30 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.1)]"
                }`}>
                  Luas Wilayah: 4,52 km² (452 Ha)
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={onToggleTheme}
                  className={`p-1.5 rounded-lg border transition-all flex items-center gap-1.5 text-xs font-bold ${
                    isLight
                      ? "bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800"
                      : "bg-white/10 hover:bg-white/20 border-white/10 text-yellow-300"
                  }`}
                  title={isLight ? "Ubah ke Mode Gelap" : "Ubah ke Mode Terang"}
                >
                  {isLight ? <Moon className="w-4 h-4 text-indigo-600" /> : <Sun className="w-4 h-4 text-yellow-400" />}
                  <span className="hidden sm:inline text-[10px]">{isLight ? "Gelap" : "Terang"}</span>
                </button>

                <button
                  onClick={onToggle}
                  className={`hidden lg:flex w-7 h-7 rounded-lg items-center justify-center transition-colors border ${
                    isLight
                      ? "bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-200"
                      : "bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border-white/5"
                  }`}
                >
                  <ChevronLeft className={`w-4 h-4 transition-transform ${!isOpen ? "rotate-180" : ""}`} />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Search Bar */}
          <div className="relative">
            <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${isLight ? "text-slate-400" : "text-emerald-400"}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari lokasi, CCTV, RW, fasilitas..."
              className={`w-full text-xs transition-all pl-9 pr-8 py-2.5 rounded-xl border ${
                isLight
                  ? "bg-slate-50 text-slate-800 placeholder-slate-400 border-slate-300 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
                  : "bg-[#05170d] text-white placeholder-gray-400 border-emerald-900/60 focus:outline-none focus:border-emerald-400 focus:shadow-[0_0_15px_rgba(16,185,129,0.3)]"
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange("")}
                className={`absolute right-2.5 top-1/2 -translate-y-1/2 ${isLight ? "text-slate-400 hover:text-slate-600" : "text-gray-400 hover:text-white"}`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Emergency Alert Card with Bulk Toggle Controls */}
          <div className={`rounded-xl border p-3 relative overflow-hidden transition-all ${
            activeAlarmCount > 0
              ? isLight
                ? "bg-red-50/90 border-red-200 shadow-sm"
                : "bg-gradient-to-br from-[#290811]/90 to-[#140307]/90 border-red-500/50 shadow-[0_0_20px_rgba(255,0,85,0.2)]"
              : isLight
                ? "bg-emerald-50/90 border-emerald-200 shadow-sm"
                : "bg-gradient-to-br from-[#062016]/90 to-[#04120c]/90 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
          }`}>
            <div className="flex items-start gap-2.5 relative z-10">
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 border ${
                activeAlarmCount > 0
                  ? isLight
                    ? "bg-red-100 border-red-300 text-red-600"
                    : "bg-red-600/30 border-red-500/60 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                  : isLight
                    ? "bg-emerald-100 border-emerald-300 text-emerald-600"
                    : "bg-emerald-600/30 border-emerald-500/60 text-emerald-400"
              }`}>
                <AlertCircle className={`w-4 h-4 ${activeAlarmCount > 0 ? "animate-pulse" : ""}`} />
              </div>
              <div className="space-y-0.5 flex-1">
                <div className="flex items-center justify-between">
                  <h4 className={`text-xs font-bold tracking-wide flex items-center gap-1.5 ${
                    activeAlarmCount > 0
                      ? isLight ? "text-red-700" : "text-red-400"
                      : isLight ? "text-emerald-700" : "text-emerald-400"
                  }`}>
                    STATUS ALARM: {activeAlarmCount > 0 ? `🚨 AKTIF (${activeAlarmCount}/${alarmPoints.length})` : "✅ SEMUA AMAN"}
                  </h4>
                </div>
                <p className={`text-[11px] leading-snug ${isLight ? "text-slate-600" : "text-gray-300"}`}>
                  {activeAlarmCount > 0
                    ? "Klik lokasi atau tombol matikan untuk menonaktifkan alarm."
                    : "Seluruh alarm warga dalam kondisi aman/normal."}
                </p>
              </div>
            </div>

            {/* Quick Bulk Toggle Switches & Actions (Admin Only) */}
            {isAdminMode && (
              <>
                <div className="grid grid-cols-2 gap-1.5 mt-2.5 pt-2 border-t border-red-900/20">
                  <button
                    onClick={onActivateAllAlarms}
                    className="py-1.5 px-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-[10px] font-bold flex items-center justify-center gap-1 transition-all"
                  >
                    <Power className="w-3 h-3" />
                    Aktifkan Semua
                  </button>
                  <button
                    onClick={onDeactivateAllAlarms}
                    className="py-1.5 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center gap-1 transition-all"
                  >
                    <Check className="w-3 h-3" />
                    Matikan Semua
                  </button>
                </div>
                
                <button
                  onClick={onEmergencyClick}
                  className={`mt-2 w-full py-2 px-3 rounded-xl text-white text-xs font-extrabold transition-all duration-200 flex items-center justify-center gap-2 tracking-wide ${
                    isLight
                      ? "bg-red-600 hover:bg-red-700 shadow-md shadow-red-200"
                      : "bg-gradient-to-r from-red-600 via-rose-600 to-red-600 hover:from-red-500 hover:to-rose-500 shadow-[0_0_15px_rgba(225,29,72,0.4)]"
                  }`}
                >
                  <Radio className="w-3.5 h-3.5 text-white animate-pulse" />
                  TINDAKAN DARURAT
                </button>
              </>
            )}
          </div>

          {/* LAYAR PETA */}
          <div className={`space-y-1.5 pt-2 border-t ${isLight ? "border-slate-200" : "border-cyan-950/80"}`}>
            <h3 className={`text-[10px] font-bold uppercase tracking-widest flex items-center justify-between ${isLight ? "text-slate-500" : "text-cyan-400"}`}>
              <span className="flex items-center gap-1.5">
                <Layers className="w-3 h-3" />
                Layar Peta
              </span>
              <span className="text-[9px] opacity-75">Toggle Layer</span>
            </h3>
            <div className="space-y-1">
              {[
                { id: "rw", label: "Batas RW", count: `${rwPolygons.length} RW`, color: "bg-purple-500 border-purple-400" },
                { id: "aset", label: "Aset Desa", count: `${asetCount} Aset`, color: "bg-cyan-500 border-cyan-400" },
                { id: "perangkat", label: "Perangkat Desa", count: `${perangkatCount} Perangkat`, color: "bg-cyan-500 border-cyan-400" },
                { id: "alarm", label: "Titik Alarm Warga", count: `${alarmPoints.length} Alarm`, color: "bg-red-500 border-red-400" },
              ].map((layer) => {
                const isActive = layers[layer.id] !== false;
                return (
                  <button
                    key={layer.id}
                    onClick={() => onLayerToggle(layer.id)}
                    className={`w-full flex items-center justify-between py-1.5 px-2.5 rounded-xl text-xs font-medium transition-all duration-200 text-left border ${
                      isLight
                        ? isActive
                          ? "bg-slate-100 border-slate-300 text-slate-900 font-bold"
                          : "bg-slate-50/50 border-transparent text-slate-500 hover:bg-slate-100"
                        : isActive
                          ? "bg-cyan-950/40 border-cyan-800/60 text-white font-bold shadow-inner"
                          : "bg-white/[0.01] border-transparent text-gray-400 hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-4 h-4 rounded flex items-center justify-center transition-all border ${
                          isActive
                            ? `${layer.color} text-white`
                            : isLight
                              ? "border-slate-300 bg-slate-200"
                              : "border-gray-700 bg-gray-900/60"
                        }`}
                      >
                        {isActive && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span>{layer.label}</span>
                    </div>
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                      isLight
                        ? "bg-slate-200 text-slate-700 border-slate-300"
                        : "text-cyan-400/80 bg-cyan-950/60 border-cyan-900/50"
                    }`}>
                      {layer.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* KATEGORI ASET */}
          <div className={`space-y-1.5 pt-2 border-t ${isLight ? "border-slate-200" : "border-cyan-950/80"}`}>
            <h3 className={`text-[10px] font-bold uppercase tracking-widest ${isLight ? "text-slate-500" : "text-cyan-400"}`}>
              Kategori Aset
            </h3>
            <div className="grid grid-cols-1 gap-1">
              {[
                { type: "Balai Desa", label: "Balai Desa", icon: Building2, bgColor: "bg-emerald-500/20 text-emerald-500 border-emerald-500/40" },
                { type: "Wisata", label: "Destinasi Wisata", icon: TreePine, bgColor: "bg-emerald-500/20 text-emerald-500 border-emerald-500/40" },
                { type: "Lapangan", label: "Lapangan", icon: TreePine, bgColor: "bg-emerald-500/20 text-emerald-500 border-emerald-500/40" },
                { type: "Sekolah", label: "Sekolah", icon: GraduationCap, bgColor: "bg-purple-500/20 text-purple-500 border-purple-500/40" },
                { type: "Masjid", label: "Masjid", icon: Building2, bgColor: "bg-amber-500/20 text-amber-500 border-amber-500/40" },
                { type: "Posyandu", label: "Posyandu", icon: Users, bgColor: "bg-pink-500/20 text-pink-500 border-pink-500/40" },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => onCategoryFilterChange(activeCategoryFilter === item.type ? "all" : item.type)}
                  className={`flex items-center justify-between p-1.5 px-2.5 rounded-lg border text-xs text-left transition-all ${
                    isLight
                      ? activeCategoryFilter === item.type
                        ? "bg-emerald-50 border-emerald-400 text-emerald-800 font-bold"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                      : activeCategoryFilter === item.type
                        ? "bg-emerald-900/40 border-emerald-400 text-white font-bold"
                        : "bg-white/[0.02] border-white/5 text-gray-300 hover:border-emerald-500/30"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded border flex items-center justify-center ${item.bgColor}`}>
                      <item.icon className="w-2.5 h-2.5" />
                    </div>
                    <span>{item.label}</span>
                  </div>
                  <Crosshair className="w-3 h-3 opacity-60" />
                </button>
              ))}
            </div>
          </div>

          {/* TITIK ALARM WARGA (Interactive List with Live Toggle Switches) */}
          <div className={`space-y-1.5 pt-2 border-t ${isLight ? "border-slate-200" : "border-cyan-950/80"}`}>
            <h3 className="text-[10px] font-bold text-red-500 uppercase tracking-widest flex items-center justify-between">
              <span>Titik Alarm Warga ({alarmPoints.length})</span>
              <span className={`w-2 h-2 rounded-full ${activeAlarmCount > 0 ? "bg-red-500 animate-ping" : "bg-emerald-500"}`} />
            </h3>
            <div className="space-y-1.5 max-h-44 overflow-y-auto custom-scrollbar">
              {alarmPoints.map((alarm) => {
                const status = alarmStatuses[alarm.id] || "AKTIF";
                const isAktif = status === "AKTIF";

                return (
                  <div
                    key={alarm.id}
                    className={`flex items-center justify-between p-2 rounded-xl border text-xs transition-all ${
                      isAktif
                        ? isLight
                          ? "bg-red-50/90 border-red-200 text-red-900"
                          : "bg-red-950/30 border-red-900/40 text-white"
                        : isLight
                          ? "bg-emerald-50/90 border-emerald-200 text-slate-800"
                          : "bg-emerald-950/20 border-emerald-900/30 text-gray-300"
                    }`}
                  >
                    <div
                      onClick={() => onSelectAlarm({ ...alarm, status })}
                      className="flex items-center gap-2 truncate cursor-pointer flex-1"
                    >
                      <MapPin className={`w-3.5 h-3.5 flex-shrink-0 ${isAktif ? "text-red-500" : "text-emerald-500"}`} />
                      <div className="truncate">
                        <p className="font-semibold text-[11px] truncate">{alarm.name}</p>
                        <p className="text-[9px] opacity-75">{alarm.rw} • {isAktif ? "🚨 DARURAT" : "✅ AMAN"}</p>
                      </div>
                    </div>

                    {/* Interactive Individual Toggle Button (Admin Only) */}
                    {isAdminMode ? (
                      <button
                        onClick={() => onToggleAlarm(alarm.id)}
                        className={`ml-2 px-2 py-1 rounded-lg text-[10px] font-extrabold flex items-center gap-1 transition-all flex-shrink-0 cursor-pointer ${
                          isAktif
                            ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm"
                            : "bg-red-600 hover:bg-red-500 text-white shadow-sm"
                        }`}
                      >
                        {isAktif ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Matikan</span>
                          </>
                        ) : (
                          <>
                            <Power className="w-3 h-3" />
                            <span>Aktifkan</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <span className={`ml-2 px-2.5 py-0.5 rounded-lg text-[9px] font-extrabold tracking-wide flex-shrink-0 ${
                        isAktif
                          ? "bg-red-500/25 text-red-400 border border-red-500/30 animate-pulse"
                          : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                      }`}>
                        {isAktif ? "DARURAT" : "AMAN"}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer info at bottom left */}
        <div className={`p-3 border-t text-[10px] leading-relaxed ${
          isLight
            ? "bg-slate-100 border-slate-200 text-slate-600"
            : "bg-[#03060f] border-cyan-950/80 text-gray-400"
        }`}>
          <p className={`font-bold ${isLight ? "text-slate-900" : "text-cyan-400"}`}>Data per Mei 2024 | Desa Sukamanah</p>
          <p>Kecamatan Megamendung, Kabupaten Bogor</p>
        </div>
      </motion.aside>
    </>
  );
};

export default SidebarMap;
