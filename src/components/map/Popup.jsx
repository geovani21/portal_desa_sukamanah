import { motion, AnimatePresence } from "framer-motion";

const iconColors = {
  Pemerintahan: "#16a34a",
  "Tempat Ibadah": "#059669",
  Kesehatan: "#ef4444",
  Pendidikan: "#3b82f6",
  Olahraga: "#8b5cf6",
  Ekonomi: "#f97316",
  Keamanan: "#ef4444",
  "Fasilitas Umum": "#6b7280",
};

const Popup = ({ data, type = "marker", onClose }) => {
  if (!data) return null;

  const isPolygon = type === "polygon";

  return (
    <AnimatePresence>
      {data && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-md p-4"
          onClick={onClose}
        >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 40 }}
        transition={{ type: "spring", duration: 0.6, bounce: 0.2, damping: 20 }}
        className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto border border-white/30 mx-4 md:mx-0"
        style={{
          boxShadow: '0 25px 80px rgba(0,0,0,0.3), 0 10px 30px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.1) inset'
        }}
        onClick={(e) => e.stopPropagation()}
      >
            {/* Header */}
            <div className="relative">
              {data.image && (
                <div className="h-48 md:h-56 overflow-hidden rounded-t-2xl">
                  <img
                    src={data.image}
                    alt={data.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                </div>
              )}

              {!data.image && (
                <div className="relative h-1.5 rounded-t-2xl overflow-hidden">
                  <div
                    className="absolute inset-0"
                    style={{ backgroundColor: data.color || iconColors[data.category] || "#16a34a" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                </div>
              )}

              <button
                onClick={onClose}
                className={`absolute top-3 right-3 w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 ${
                  data.image
                    ? "bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-600"
                }`}
                aria-label="Tutup"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {data.image && data.category && (
                <div className="absolute top-3 left-3">
                  <span
                    className="text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm"
                    style={{
                      backgroundColor: `${iconColors[data.category] || "#16a34a"}30`,
                      color: iconColors[data.category] || "#16a34a",
                      border: `1px solid ${iconColors[data.category] || "#16a34a"}40`,
                    }}
                  >
                    {data.category}
                  </span>
                </div>
              )}

              {data.image && (
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-bold text-lg drop-shadow-lg">{data.name}</h3>
                  {data.address && (
                    <p className="text-white/80 text-xs mt-1 flex items-center gap-1.5 drop-shadow">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {data.address}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Content */}
            <div className={`${data.image ? "" : "pt-5"} px-5 pb-5`}>
              {!data.image && (
                <>
                  <div className="flex items-center gap-2 mb-2">
                    {data.category && (
                      <span
                        className="text-xs font-semibold px-2.5 py-1 rounded-full"
                        style={{
                          backgroundColor: `${iconColors[data.category] || "#16a34a"}15`,
                          color: iconColors[data.category] || "#16a34a",
                        }}
                      >
                        {data.category}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1.5">{data.name}</h3>
                  {data.address && (
                    <p className="text-sm text-gray-500 flex items-center gap-1.5 mb-4">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {data.address}
                    </p>
                  )}
                </>
              )}

              {data.description && (
                <p className="text-sm text-gray-600 leading-relaxed mb-5">{data.description}</p>
              )}

              {isPolygon && (
                <>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-xl p-4 text-center border border-blue-200/50">
                      <p className="text-2xl md:text-3xl font-bold text-blue-600">{data.population.toLocaleString("id-ID")}</p>
                      <p className="text-xs text-blue-500 mt-1 font-medium">Penduduk</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100/50 rounded-xl p-4 text-center border border-green-200/50">
                      <p className="text-2xl md:text-3xl font-bold text-green-600">{data.kepalaKeluarga.toLocaleString("id-ID")}</p>
                      <p className="text-xs text-green-500 mt-1 font-medium">Kepala Keluarga</p>
                    </div>
                  </div>
                  <div className="space-y-3 mb-4 bg-gray-50/50 rounded-xl p-4">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Ketua RW</p>
                        <p className="text-sm font-semibold text-gray-800">{data.ketuaRW}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Informasi</p>
                        <p className="text-sm font-medium text-gray-700">{data.description}</p>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {!isPolygon && (
                <div className="space-y-3">
                  {data.hours && (
                    <div className="flex items-center gap-3 text-sm p-3 bg-gray-50 rounded-xl">
                      <div className="w-9 h-9 bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium">Jam Operasional</p>
                        <p className="text-sm font-semibold text-gray-700">{data.hours}</p>
                      </div>
                    </div>
                  )}

                  {data.phone && (
                    <div className="flex items-center gap-3 text-sm p-3 bg-gray-50 rounded-xl">
                      <div className="w-9 h-9 bg-gradient-to-br from-green-50 to-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium">Telepon</p>
                        <a href={`tel:${data.phone.replace(/\s/g, "")}`} className="text-sm font-semibold text-green-600 hover:text-green-700 transition-colors">
                          {data.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {data.securityPersonnel && (
                    <div className="flex items-center gap-3 text-sm p-3 bg-gray-50 rounded-xl">
                      <div className="w-9 h-9 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium">Personil Keamanan</p>
                        <p className="text-sm font-semibold text-gray-700">{data.securityPersonnel}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Popup;
