import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mapMarkers, rwPolygons } from "../../data/mapData";

const categoryColors = {
  Pemerintahan: "#16a34a",
  "Tempat Ibadah": "#059669",
  Kesehatan: "#ef4444",
  Pendidikan: "#3b82f6",
  Olahraga: "#8b5cf6",
  Ekonomi: "#f97316",
  Keamanan: "#ef4444",
  "Fasilitas Umum": "#6b7280",
};

const rwColors = ["#3b82f6", "#22c55e", "#f97316", "#8b5cf6", "#ec4899"];

const sidebarIcons = {
  Building2: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  Mosque: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l3.09 3.09a4 4 0 01.91 2.63V9h2a2 2 0 012 2v2a2 2 0 01-2 2h-2v6H9v-6H7a2 2 0 01-2-2v-2a2 2 0 012-2h2V7.72a4 4 0 01.91-2.63L12 2z" />
    </svg>
  ),
  Stethoscope: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
  ),
  BookOpen: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  Trophy: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 9H4.5a2.5 2.5 0 010-5H6m12 0h1.5a2.5 2.5 0 010 5H18M6 9v6a3 3 0 003 3h6a3 3 0 003-3V9M6 9h12" />
    </svg>
  ),
  Heart: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  Store: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  Shield: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  TrendingUp: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  Cross: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  ),
  MapPin: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
};

const Sidebar = ({ isOpen, onToggle, onSelectMarker, onSelectPolygon, activeFilter, selectedMarker, selectedPolygon }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("fasilitas");

  const filteredMarkers = useMemo(() => {
    let filtered = mapMarkers;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q)
      );
    }
    if (activeFilter && activeFilter !== "all") {
      filtered = filtered.filter((m) => m.category === activeFilter);
    }
    return filtered;
  }, [searchQuery, activeFilter]);

  const groupedMarkers = useMemo(() => {
    const groups = {};
    filteredMarkers.forEach((marker) => {
      if (!groups[marker.category]) {
        groups[marker.category] = [];
      }
      groups[marker.category].push(marker);
    });
    return groups;
  }, [filteredMarkers]);

  const filteredRW = useMemo(() => {
    if (!searchQuery) return rwPolygons;
    const q = searchQuery.toLowerCase();
    return rwPolygons.filter(
      (rw) =>
        rw.name.toLowerCase().includes(q) ||
        rw.id.toLowerCase().includes(q) ||
        rw.ketuaRW.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  useEffect(() => {
    if (!isOpen) {
      setSearchQuery("");
    }
  }, [isOpen]);

  return (
    <>
      <button
        onClick={onToggle}
        className="absolute top-4 left-4 z-30 w-10 h-10 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 flex items-center justify-center hover:bg-white transition-all duration-200 group"
        aria-label={isOpen ? "Tutup panel" : "Buka panel"}
      >
        <svg
          className={`w-5 h-5 text-gray-600 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
        </svg>
      </button>

      <AnimatePresence>
        {isOpen && (
      <motion.div
        initial={{ opacity: 0, x: -340 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -340 }}
        transition={{ type: "spring", damping: 30, stiffness: 280, mass: 0.8 }}
        className="absolute top-4 left-16 z-30 w-72 max-h-[calc(100%-2rem)] bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200/80 overflow-hidden flex flex-col"
      >
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                Jelajahi Desa
              </h3>
              <div className="relative mt-3">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari fasilitas atau RW..."
                  className="w-full pl-9 pr-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all duration-200 hover:border-gray-300"
                  style={{ boxShadow: searchQuery ? '0 0 0 3px rgba(22, 163, 74, 0.1)' : 'none' }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            <div className="flex border-b border-gray-100">
              <button
                onClick={() => setActiveTab("fasilitas")}
                className={`flex-1 py-2.5 text-xs font-semibold text-center transition-all duration-200 ${
                  activeTab === "fasilitas"
                    ? "text-green-600 border-b-2 border-green-500"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Fasilitas ({filteredMarkers.length})
              </button>
              <button
                onClick={() => setActiveTab("rw")}
                className={`flex-1 py-2.5 text-xs font-semibold text-center transition-all duration-200 ${
                  activeTab === "rw"
                    ? "text-green-600 border-b-2 border-green-500"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Wilayah RW ({filteredRW.length})
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {activeTab === "fasilitas" && (
                <>
                  {Object.keys(groupedMarkers).length === 0 ? (
                    <div className="text-center py-8">
                      <svg className="w-10 h-10 text-gray-300 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <p className="text-xs text-gray-400">Tidak ada hasil ditemukan</p>
                    </div>
                  ) : (
                    Object.entries(groupedMarkers).map(([category, markers]) => (
                      <div key={category}>
                        <div className="flex items-center gap-2 px-2 py-1.5 mt-2 first:mt-0">
                          <div
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{ backgroundColor: categoryColors[category] || "#6b7280" }}
                          />
                          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                            {category}
                          </span>
                          <span className="text-[10px] text-gray-400 ml-auto">{markers.length}</span>
                        </div>
                        {markers.map((marker) => {
                          const isSelected = selectedMarker?.id === marker.id;
                          return (
                              <motion.button
                                key={marker.id}
                                whileHover={{ x: 3, y: -1 }}
                                whileTap={{ scale: 0.97 }}
                                onClick={() => onSelectMarker(marker)}
                                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-all duration-200 ${
                                  isSelected
                                    ? "bg-green-50 border border-green-200 shadow-md"
                                    : "hover:bg-gray-50 hover:shadow-sm border border-transparent hover:border-gray-100"
                                }`}
                              >
                              <div
                                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                                style={{ backgroundColor: `${marker.color}15` }}
                              >
                                <div style={{ color: marker.color }}>
                                  {sidebarIcons[marker.icon] || sidebarIcons.MapPin}
                                </div>
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-semibold text-gray-800 truncate">
                                  {marker.name}
                                </p>
                                <p className="text-[10px] text-gray-500 truncate">
                                  {marker.category} {marker.address ? `• ${marker.address}` : ""}
                                </p>
                              </div>
                              {isSelected && (
                                <svg className="w-3.5 h-3.5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              )}
                            </motion.button>
                          );
                        })}
                      </div>
                    ))
                  )}
                </>
              )}

              {activeTab === "rw" && (
                <>
                  {filteredRW.length === 0 ? (
                    <div className="text-center py-8">
                      <svg className="w-10 h-10 text-gray-300 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <p className="text-xs text-gray-400">Tidak ada hasil ditemukan</p>
                    </div>
                  ) : (
                    filteredRW.map((rw, idx) => {
                      const isSelected = selectedPolygon?.id === rw.id;
                      return (
                        <motion.button
                          key={rw.id}
                          whileHover={{ x: 3, y: -1 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => onSelectPolygon(rw)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 ${
                            isSelected
                              ? "bg-blue-50 border border-blue-200 shadow-md"
                              : "hover:bg-gray-50 hover:shadow-sm border border-transparent hover:border-gray-100"
                          }`}
                        >
                          <div
                            className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: `${rwColors[idx]}20` }}
                          >
                            <div
                              className="w-3 h-3 rounded-sm"
                              style={{ backgroundColor: rwColors[idx], opacity: 0.6 }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-gray-800 truncate">
                              {rw.name}
                            </p>
                            <p className="text-[10px] text-gray-500">
                              {rw.population.toLocaleString("id-ID")} jiwa • {rw.kepalaKeluarga} KK
                            </p>
                          </div>
                          <span
                            className="text-[10px] font-bold"
                            style={{ color: rwColors[idx] }}
                          >
                            {rw.id}
                          </span>
                          {isSelected && (
                            <svg className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </motion.button>
                      );
                    })
                  )}
                </>
              )}
            </div>

            <div className="p-3 border-t border-gray-100 bg-gray-50/50">
              <p className="text-[10px] text-gray-400 text-center">
                {mapMarkers.length} Fasilitas • {rwPolygons.length} Wilayah RW
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
