import { motion } from "framer-motion";

const TooltipMap = ({ data, position, type = "fasilitas" }) => {
  if (!data || !position) return null;

  const isAlarm = type === "alarm" || data.category === "Titik Alarm Warga";
  const tooltipWidth = 200;
  const x = Math.max(10, Math.min(position.x - tooltipWidth / 2, window.innerWidth - tooltipWidth - 10));
  const y = Math.max(10, position.y - 75);

  return (
    <motion.div
      initial={{ opacity: 0, y: 6, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.95 }}
      transition={{ duration: 0.15 }}
      className="fixed z-50 pointer-events-none select-none"
      style={{ left: x, top: y, width: tooltipWidth }}
    >
      <div className="bg-[#080f1e]/95 backdrop-blur-md rounded-xl p-2.5 border border-cyan-500/30 shadow-xl text-white">
        {isAlarm ? (
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <p className="text-xs font-bold text-red-400 truncate">{data.name}</p>
            </div>
            <p className="text-[10px] text-gray-300 font-medium">
              Lokasi: <span className="text-white font-bold">{data.rw}</span> • Status: <span className="text-red-400 font-bold">{data.status || "AKTIF"}</span>
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: data.color || "#06b6d4" }}
              />
              <p className="text-xs font-bold text-white truncate">{data.name}</p>
            </div>
            <p className="text-[10px] text-cyan-300 font-medium truncate">
              {data.category} {data.rw ? `• ${data.rw}` : ""}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default TooltipMap;
