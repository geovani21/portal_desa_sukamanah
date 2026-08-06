import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Map, Compass, Info, ShieldAlert, Plus, Minus, RotateCcw, X, MapPin, Building2 } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { mapMarkers, rwPolygons, alarmPoints } from "../../data/villageMapData";
import PolygonLayer from "../village-map/PolygonLayer";
import MapMarker from "../village-map/MapMarker";
import desaMapImage from "../../assets/desa-sukamanah.jpg";

const PetaWilayah = () => {
  const { isDark } = useTheme();
  const [zoomLevel, setZoomLevel] = useState(1);
  const [hoveredPolygon, setHoveredPolygon] = useState(null);
  const [selectedPolygon, setSelectedPolygon] = useState(null);
  const [selectedMarker, setSelectedMarker] = useState(null);

  // Filter markers to show the same assets as interactive map page (non-CCTV, non-PJU by default)
  const displayMarkers = useMemo(() => {
    return mapMarkers.filter(
      (m) => m.category === "Aset Desa"
    );
  }, []);

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 0.75));
  const handleResetZoom = () => setZoomLevel(1);

  const handlePolygonClick = (poly) => {
    setSelectedPolygon(poly.id);
    setSelectedMarker(null);
  };

  const handleMarkerClick = (marker) => {
    setSelectedMarker(marker);
    setSelectedPolygon(null);
  };

  return (
    <section id="peta-wilayah" className={`py-16 md:py-24 relative overflow-hidden transition-colors duration-500 ${
      isDark ? "bg-[#040812] border-t border-slate-900" : "bg-white border-t border-slate-100"
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-4 border ${
              isDark ? "bg-emerald-950/80 border-emerald-500/30 text-emerald-400" : "bg-emerald-50 border-emerald-200 text-emerald-700"
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            <span>Peta Kawasan Ekowisata Resmi</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Peta Lokasi <span className="text-emerald-600">Destinasi Wisata</span>
          </h2>
          
          <p className={`text-sm ${isDark ? "text-slate-400" : "text-gray-600"}`}>
            Panduan peta wilayah interaktif dan posisi landmark destinasi rekreasi alam Desa Wisata Sukamanah.
          </p>
        </div>

        {/* Card UI Wrapper for Static Map to Prevent Horizontal Scrolling Overflow */}
        <div className={`rounded-3xl border overflow-hidden max-w-full shadow-2xl flex flex-col md:flex-row items-stretch ${
          isDark ? "bg-[#091122] border-slate-800" : "bg-white border-slate-200"
        }`}>
          
          {/* Sisi Kiri: Peta Statik dengan 1:1 aspect ratio agar overlay polygon & marker presisi dan identik */}
          <div className="flex-[3] relative bg-[#070b14] overflow-hidden aspect-square min-h-[350px] sm:min-h-[400px] md:min-h-[450px]">
            
            {/* Zooming and scaling wrapper */}
            <div
              className="absolute inset-0 w-full h-full transition-transform duration-500 ease-out origin-center"
              style={{
                transform: `scale(${zoomLevel})`,
              }}
            >
              {/* Map background image */}
              <img
                src={desaMapImage}
                alt="Peta Wisata Desa Sukamanah"
                className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
              />
              
              {/* Dark/Light overlay tint */}
              <div className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
                isDark ? "bg-black/40" : "bg-emerald-900/5"
              }`} />

              {/* SVG Canvas overlay matching 400x400 coordinate space of interactive map */}
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 400 400"
                preserveAspectRatio="xMidYMid meet"
              >
                {/* Defs from PolygonLayer for glow cyan filter */}
                <defs>
                  <filter id="glowCyan" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* RW Polygons & Boundaries Layer (Identical to interactive map page) */}
                <PolygonLayer
                  hoveredPolygon={hoveredPolygon}
                  selectedPolygon={selectedPolygon}
                  onHover={setHoveredPolygon}
                  onClick={handlePolygonClick}
                />

                {/* Map Markers Layer (Identical to interactive map page) */}
                {displayMarkers.map((marker) => (
                  <MapMarker
                    key={marker.id}
                    marker={marker}
                    onHover={() => {}}
                    onClick={handleMarkerClick}
                  />
                ))}
              </svg>
            </div>

            {/* Map Controls */}
            <div className={`absolute bottom-4 right-4 flex flex-col gap-1 backdrop-blur-md rounded-xl p-1 border shadow-xl z-20 ${
              isDark ? "bg-slate-900/90 border-slate-800 text-white" : "bg-white/95 border-slate-200 text-slate-700"
            }`}>
              <button
                onClick={handleZoomIn}
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer"
                title="Perbesar"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                onClick={handleZoomOut}
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer"
                title="Perkecil"
              >
                <Minus className="w-4 h-4" />
              </button>
              <div className="w-6 h-px mx-auto bg-slate-250 dark:bg-slate-850" />
              <button
                onClick={handleResetZoom}
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer"
                title="Reset Tampilan"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Compass */}
            <div className="absolute top-4 left-4 pointer-events-none z-20">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-900/80 border border-white/20 text-white backdrop-blur-sm shadow-lg">
                <span className="absolute -top-0.5 text-[8px] font-bold">N</span>
                <span className="absolute -right-0.5 text-[8px] font-bold">E</span>
                <span className="absolute -bottom-0.5 text-[8px] font-bold">S</span>
                <div className="p-3 bg-emerald-500/15 rounded-xl">
                  <Compass className="w-6 h-6 text-emerald-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Sisi Kanan: Keterangan / Legenda Ringkas */}
          <div className={`flex-[2] p-6 sm:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l ${
            isDark ? "border-slate-800 bg-[#091122]" : "border-slate-200 bg-slate-50"
          }`}>
            <div className="space-y-6">
              <h3 className="text-lg font-black tracking-tight border-b pb-2 flex items-center gap-2 border-slate-800/10 dark:border-slate-100/10">
                <Info className="w-5 h-5 text-emerald-500" />
                Keterangan Wilayah & Aset
              </h3>
              
              {/* Detailed legend list matching interactive map themes */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#a855f7]" />
                  <span>RW 01 Krajan</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#06b6d4]" />
                  <span>RW 02 Karangsari</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
                  <span>RW 03 Cikaret</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#eab308]" />
                  <span>RW 04 Pasirjaya</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f43f5e]" />
                  <span>RW 05 Sukamulya</span>
                </div>
                <div className="flex items-center gap-2 col-span-2 border-t pt-2 border-slate-800/10 dark:border-slate-100/10">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
                  <span className="font-semibold text-slate-500 dark:text-slate-400">Titik Aset Desa</span>
                </div>
              </div>

              {/* Dynamic details when clicking polygons or markers */}
              <div className="mt-4 pt-4 border-t border-slate-800/10 dark:border-slate-100/10">
                {selectedMarker ? (
                  <div className={`p-4 rounded-xl border ${isDark ? "bg-slate-950 border-slate-850" : "bg-white border-slate-200"}`}>
                    <div className="flex items-center gap-1.5 border-b pb-2 mb-3 border-emerald-500/10">
                      <Building2 className="w-4 h-4 text-emerald-500" />
                      <h4 className="font-black text-xs uppercase tracking-wider text-emerald-500">Detail Aset Terpilih</h4>
                    </div>
                    <p className="font-bold text-sm mt-1">{selectedMarker.name}</p>
                    <p className="text-xs text-slate-400 mt-1">{selectedMarker.description}</p>
                    <p className="text-2xs text-slate-500 mt-1">Wilayah: {selectedMarker.rw}</p>
                  </div>
                ) : selectedPolygon ? (
                  <div className={`p-4 rounded-xl border ${isDark ? "bg-slate-950 border-slate-850" : "bg-white border-slate-200"}`}>
                    <div className="flex items-center gap-1.5 border-b pb-2 mb-3 border-emerald-500/10">
                      <MapPin className="w-4 h-4 text-emerald-500" />
                      <h4 className="font-black text-xs uppercase tracking-wider text-emerald-500">Wilayah Terpilih</h4>
                    </div>
                    <p className="font-bold text-sm mt-1">{selectedPolygon}</p>
                    {rwPolygons.find(p => p.id === selectedPolygon) && (
                      <>
                        <p className="text-xs text-slate-400 mt-1">Kepala RW: {rwPolygons.find(p => p.id === selectedPolygon).head}</p>
                        <p className="text-xs text-slate-400">Populasi: {rwPolygons.find(p => p.id === selectedPolygon).population} Jiwa</p>
                      </>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">
                    Klik pada area wilayah RW atau pin aset desa di dalam peta untuk memunculkan rincian informasi.
                  </p>
                )}
              </div>
            </div>

            <div className={`mt-6 p-4 rounded-xl border flex gap-2 text-xs font-semibold text-slate-500 ${
              isDark ? "bg-[#0b162f] border-slate-855" : "bg-white border-slate-150 shadow-sm"
            }`}>
              <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>
                Peta ini menggunakan sensor data dan penanda yang identik dengan Halaman Peta Interaktif Utama.
              </span>
            </div>
          </div>
        </div>
        
        {/* Caption below map card */}
        <p className="text-center text-2xs uppercase tracking-widest font-black text-slate-400 mt-4">
          Peta Ekowisata Desa Sukamanah • Seluruh Hak Cipta Dilindungi
        </p>

      </div>
    </section>
  );
};

export default PetaWilayah;
