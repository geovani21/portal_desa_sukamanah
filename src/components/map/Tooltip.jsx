import { motion } from "framer-motion";

const Tooltip = ({ data, position, type = "marker" }) => {
  if (!data || !position) return null;

  const tooltipWidth = type === "polygon" ? 240 : 210;
  const tooltipHeight = type === "polygon" ? 140 : 120;
  const isPolygon = type === "polygon";

  // Smart positioning - tidak terpotong layar
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  
  let x = position.x + 15;
  let y = position.y - tooltipHeight - 10;

  // Jika tooltip melebihi batas kanan
  if (x + tooltipWidth > viewportWidth - 10) {
    x = position.x - tooltipWidth - 15;
  }
  
  // Jika tooltip melebihi batas kiri
  if (x < 10) {
    x = 10;
  }

  // Jika tooltip melebihi batas atas
  if (y < 10) {
    y = position.y + 20;
  }

  // Jika tooltip melebihi batas bawah
  if (y + tooltipHeight > viewportHeight - 10) {
    y = viewportHeight - tooltipHeight - 10;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.92 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="fixed z-50 pointer-events-none"
      style={{
        left: x,
        top: y,
        width: tooltipWidth,
      }}
    >
      <div className="glass-dark rounded-xl shadow-2xl border border-white/10 p-3.5"
        style={{
          boxShadow: '0 20px 60px rgba(0,0,0,0.3), 0 8px 20px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.05) inset'
        }}
      >
        {/* Polygon Tooltip */}
        {isPolygon && (
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <div
                className="w-3 h-3 rounded-sm flex-shrink-0"
                style={{ backgroundColor: data.color, opacity: 0.7 }}
              />
              <p className="text-white text-xs font-bold truncate">{data.name}</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white/5 rounded-lg p-2">
                <p className="text-[9px] text-gray-400 font-medium">Penduduk</p>
                <p className="text-xs text-white font-bold">{data.population.toLocaleString("id-ID")}</p>
              </div>
              <div className="bg-white/5 rounded-lg p-2">
                <p className="text-[9px] text-gray-400 font-medium">KK</p>
                <p className="text-xs text-white font-bold">{data.kepalaKeluarga.toLocaleString("id-ID")}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>Ketua: <span className="text-gray-300 font-medium">{data.ketuaRW}</span></span>
            </div>
          </div>
        )}

        {/* Marker Tooltip */}
        {!isPolygon && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0 ring-2 ring-white/20"
                style={{ backgroundColor: data.color }}
              />
              <p className="text-white text-[11px] font-bold truncate">{data.name}</p>
            </div>
            <p className="text-[10px] text-gray-400 leading-relaxed line-clamp-2">{data.description}</p>
            <div className="flex items-center gap-2 pt-1 border-t border-white/5">
              <div className="flex items-center gap-1 text-[9px] text-gray-500">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                <span>{data.category}</span>
              </div>
              {data.address && (
                <div className="flex items-center gap-1 text-[9px] text-gray-500">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="truncate max-w-[100px]">{data.address}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Tooltip;
