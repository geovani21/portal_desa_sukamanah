import { motion } from "framer-motion";
import { Shield, Plus, Minus, RotateCcw } from "lucide-react";

const MapOverlay = ({ children, onZoomIn, onZoomOut, onResetZoom, zoomLevel, mapTheme }) => {
  const isLight = mapTheme === "light";

  return (
    <div className={`relative w-full h-full rounded-2xl overflow-hidden border shadow-2xl transition-colors duration-500 select-none ${
      isLight
        ? "bg-[#e2e8f0] border-slate-300 shadow-slate-300/50"
        : "bg-[#070b14] border-cyan-900/40 shadow-[0_0_35px_rgba(0,180,255,0.15)]"
    }`}>
      {/* High Quality Satellite Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-500 ease-out"
        style={{
          backgroundImage: `url('/desa-sukamanah.jpg')`,
          transform: `scale(${zoomLevel || 1})`,
          transformOrigin: "center center",
        }}
      >
        {/* Vignette Tint - Light vs Dark */}
        <div className={`absolute inset-0 transition-opacity duration-500 ${
          isLight
            ? "bg-gradient-to-b from-white/20 via-transparent to-slate-900/40"
            : "bg-gradient-to-b from-black/45 via-black/25 to-black/55"
        }`} />
        
        {/* Cyber Grid Lines - Subtle in light mode */}
        <div
          className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
            isLight ? "opacity-[0.03]" : "opacity-[0.06]"
          }`}
          style={{
            backgroundImage: `
              linear-gradient(${isLight ? "rgba(15,23,42,0.3)" : "rgba(6,182,212,0.25)"} 1px, transparent 1px),
              linear-gradient(90deg, ${isLight ? "rgba(15,23,42,0.3)" : "rgba(6,182,212,0.25)"} 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* RADAR SCANLINE ANIMATION */}
        <motion.div
          className={`absolute inset-x-0 h-24 border-b pointer-events-none ${
            isLight
              ? "bg-gradient-to-b from-transparent via-blue-500/10 to-blue-400/15 border-blue-400/30"
              : "bg-gradient-to-b from-transparent via-cyan-500/10 to-cyan-400/20 border-cyan-400/40"
          }`}
          animate={{
            top: ["-20%", "120%"],
          }}
          transition={{
            repeat: Infinity,
            duration: 8,
            ease: "linear",
          }}
        />
      </div>

      {/* SVG Canvas for Map Polygons, Boundaries, River, and Markers */}
      <div
        className="absolute inset-0 w-full h-full transition-transform duration-500 ease-out"
        style={{
          transform: `scale(${zoomLevel || 1})`,
          transformOrigin: "center center",
        }}
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 400 400"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* BATAS DESA TOP LABEL */}
          <text
            x="200"
            y="15"
            textAnchor="middle"
            fill={isLight ? "rgba(15, 23, 42, 0.95)" : "rgba(255, 255, 255, 0.85)"}
            fontSize="6.5"
            fontWeight="900"
            letterSpacing="2px"
            style={{
              textShadow: isLight
                ? "0 0 6px rgba(255,255,255,0.9), 0 0 10px rgba(255,255,255,0.9)"
                : "0 0 8px rgba(0,0,0,0.95)",
            }}
          >
            BATAS DESA
          </text>

          {/* BATAS DESA BOTTOM LABEL */}
          <text
            x="230"
            y="390"
            textAnchor="middle"
            fill={isLight ? "rgba(15, 23, 42, 0.95)" : "rgba(255, 255, 255, 0.85)"}
            fontSize="6.5"
            fontWeight="900"
            letterSpacing="2px"
            style={{
              textShadow: isLight
                ? "0 0 6px rgba(255,255,255,0.9), 0 0 10px rgba(255,255,255,0.9)"
                : "0 0 8px rgba(0,0,0,0.95)",
            }}
          >
            BATAS DESA
          </text>

          {/* SUNGAI CILIWUNG RIVER FLOW */}
          <path
            d="M 30 360 Q 120 340 220 375 T 380 375"
            fill="none"
            stroke={isLight ? "rgba(2, 132, 199, 0.8)" : "rgba(56, 189, 248, 0.6)"}
            strokeWidth="3.5"
            strokeDasharray="8 4"
            className="animate-river"
          />
          <text
            x="160"
            y="358"
            textAnchor="middle"
            transform="rotate(10, 160, 358)"
            fill={isLight ? "#0369a1" : "rgba(56, 189, 248, 0.95)"}
            fontSize="6"
            fontWeight="800"
            fontStyle="italic"
            style={{
              textShadow: isLight
                ? "0 0 6px rgba(255,255,255,0.9)"
                : "0 0 8px rgba(0,0,0,0.95)",
            }}
          >
            Sungai Ciliwung
          </text>

          {/* Children (Polygons and Markers) */}
          {children}
        </svg>
      </div>

      {/* TOP-LEFT COMPASS ROSE */}
      <div className="absolute top-5 left-6 pointer-events-none flex flex-col items-center">
        <div className="relative w-14 h-14 flex items-center justify-center">
          <div className={`absolute inset-0 rounded-full border backdrop-blur-sm transition-all ${
            isLight
              ? "bg-white/80 border-slate-300 shadow-lg text-slate-800"
              : "bg-cyan-950/20 border-cyan-400/30 shadow-[0_0_15px_rgba(6,182,212,0.35)]"
          }`} />
          <span className={`absolute -top-0.5 text-[9px] font-extrabold ${isLight ? "text-slate-900" : "text-cyan-300"}`}>N</span>
          <span className={`absolute -right-0.5 text-[9px] font-bold ${isLight ? "text-slate-600" : "text-cyan-300/80"}`}>E</span>
          <span className={`absolute -bottom-0.5 text-[9px] font-bold ${isLight ? "text-slate-600" : "text-cyan-300/80"}`}>S</span>
          <span className={`absolute -left-0.5 text-[9px] font-bold ${isLight ? "text-slate-600" : "text-cyan-300/80"}`}>W</span>
          
          <motion.svg
            className={`w-8 h-8 ${isLight ? "text-blue-600" : "text-cyan-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.9)]"}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          >
            <polygon points="12,2 14.5,9.5 22,12 14.5,14.5 12,22 9.5,14.5 2,12 9.5,9.5" fill="currentColor" fillOpacity="0.25" strokeWidth="1" />
            <polygon points="12,2 14,10 12,12 10,10" fill="currentColor" />
          </motion.svg>
        </div>
      </div>

      {/* TOP-RIGHT LEGEND BOX (KETERANGAN) */}
      <div className={`absolute top-4 right-4 backdrop-blur-md rounded-xl p-3 shadow-xl w-44 text-[11px] space-y-2 pointer-events-auto transition-all ${
        isLight
          ? "bg-white/90 border border-slate-200 text-slate-800"
          : "bg-[#080d19]/90 border border-cyan-900/40 text-white"
      }`}>
        <h4 className={`text-[10px] font-bold uppercase tracking-wider border-b pb-1 ${
          isLight ? "text-slate-500 border-slate-200" : "text-gray-300 border-white/10"
        }`}>
          KETERANGAN
        </h4>
        <div className={`space-y-1.5 font-medium ${isLight ? "text-slate-700" : "text-gray-200"}`}>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.8)] animate-pulse" />
            <span>Titik Alarm Warga</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span>Aset Desa</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>Lapangan</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
            <span>Sekolah</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span>Masjid</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-pink-500" />
            <span>Posyandu</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>CCTV</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
            <span>Pos Ronda</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <span>PJU</span>
          </div>
        </div>
      </div>

      {/* FLOATING MAP ZOOM & CONTROLS */}
      <div className={`absolute bottom-16 right-4 flex flex-col gap-1 backdrop-blur-md rounded-xl p-1 shadow-xl pointer-events-auto border transition-all ${
        isLight
          ? "bg-white/90 border-slate-200 text-slate-700"
          : "bg-[#080d19]/90 border-cyan-900/40 text-white"
      }`}>
        <button
          onClick={onZoomIn}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
            isLight
              ? "bg-slate-100 hover:bg-slate-200 text-slate-700"
              : "bg-white/5 hover:bg-cyan-500/20 text-gray-300 hover:text-cyan-300"
          }`}
          title="Zoom In"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          onClick={onZoomOut}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
            isLight
              ? "bg-slate-100 hover:bg-slate-200 text-slate-700"
              : "bg-white/5 hover:bg-cyan-500/20 text-gray-300 hover:text-cyan-300"
          }`}
          title="Zoom Out"
        >
          <Minus className="w-4 h-4" />
        </button>
        <div className={`w-6 h-px mx-auto ${isLight ? "bg-slate-200" : "bg-white/10"}`} />
        <button
          onClick={onResetZoom}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
            isLight
              ? "bg-slate-100 hover:bg-slate-200 text-slate-700"
              : "bg-white/5 hover:bg-cyan-500/20 text-gray-300 hover:text-cyan-300"
          }`}
          title="Reset Zoom"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* BOTTOM-RIGHT SLOGAN BADGE */}
      <div className={`absolute bottom-4 right-4 backdrop-blur-md rounded-full px-4 py-2 flex items-center gap-2 text-xs font-semibold pointer-events-auto border transition-all ${
        isLight
          ? "bg-white/95 border-slate-300 text-slate-800 shadow-md"
          : "bg-[#081224]/90 border-cyan-500/30 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.25)]"
      }`}>
        <Shield className={`w-4 h-4 animate-pulse ${isLight ? "text-blue-600" : "text-cyan-400"}`} />
        <span>Desa Aman, Warga Nyaman</span>
      </div>

      {/* CSS Keyframes for River Dash Flow */}
      <style>{`
        @keyframes riverDash {
          to {
            stroke-dashoffset: -36;
          }
        }
        .animate-river {
          animation: riverDash 3s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default MapOverlay;
