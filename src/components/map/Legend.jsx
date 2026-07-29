import { motion } from "framer-motion";
import { layerCategories } from "../../data/mapData";

const Legend = ({ activeFilter, onFilterChange, isExpanded, onToggle, polygonHover }) => {
  return (
    <motion.div
      initial={false}
      animate={{ 
        width: isExpanded ? "auto" : 48,
      }}
      transition={{ type: "spring", damping: 25, stiffness: 250 }}
      className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-gray-200/80 overflow-hidden"
    >
      <div className="p-3">

        {/* Filter buttons */}
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="mt-3 space-y-1"
          >
            {layerCategories.map((cat) => {
              const isActive = activeFilter === cat.id;
              const categoryColorMap = {
                all: "from-green-400 via-blue-400 to-purple-400",
                Pemerintahan: "#16a34a",
                "Tempat Ibadah": "#059669",
                Kesehatan: "#ef4444",
                Pendidikan: "#3b82f6",
                Olahraga: "#8b5cf6",
                Ekonomi: "#f97316",
                Keamanan: "#ef4444",
                "Fasilitas Umum": "#6b7280",
              };
              return (
                <button
                  key={cat.id}
                  onClick={() => onFilterChange(cat.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-green-50 text-green-700 border border-green-200 shadow-sm ring-1 ring-green-200 font-semibold"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-800 border border-transparent hover:border-gray-200 hover:shadow-sm"
                  }`}
                >
                  <span
                    className={`w-3 h-3 rounded-full flex-shrink-0 ring-2 ring-offset-1 ${
                      cat.id === "all"
                        ? "bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 ring-white"
                        : ""
                    }`}
                    style={
                      cat.id !== "all"
                        ? { backgroundColor: categoryColorMap[cat.id] || "#6b7280", ringColor: `${categoryColorMap[cat.id]}30` }
                        : {}
                    }
                  />
                  <span className="truncate flex-1 text-left">{cat.label}</span>
                  {isActive && (
                    <svg className="w-3.5 h-3.5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              );
            })}

            {/* Divider */}
            <div className="my-2 border-t border-gray-100" />

            {/* RW Polygon Info */}
                  <div className="px-3 py-2">
                    <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                      </svg>
                      Wilayah RW
                    </p>
                    {["RW 01", "RW 02", "RW 03", "RW 04", "RW 05"].map((rw, idx) => {
                      const colors = ["#3b82f6", "#22c55e", "#f97316", "#8b5cf6", "#ec4899"];
                      const rwData = [
                        { name: "Krajan", pop: 620 },
                        { name: "Karangsari", pop: 580 },
                        { name: "Cikaret", pop: 540 },
                        { name: "Pasirjaya", pop: 560 },
                        { name: "Sukamulya", pop: 550 },
                      ];
                      return (
                        <div
                          key={rw}
                          className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-all duration-200 ${
                            polygonHover === rw ? "bg-gray-50 shadow-sm ring-1 ring-gray-200" : "hover:bg-gray-50/50"
                          }`}
                        >
                          <div className="relative flex-shrink-0">
                            <div
                              className="w-3.5 h-3.5 rounded-sm flex-shrink-0 border-2"
                              style={{ backgroundColor: `${colors[idx]}30`, borderColor: colors[idx] }}
                            />
                          </div>
                          <div className="flex-1 min-w-0 flex items-center gap-1.5">
                            <span className={`text-xs font-semibold ${polygonHover === rw ? `text-${colors[idx]}` : 'text-gray-700'}`}>{rw}</span>
                            <span className="text-[10px] text-gray-400">- {rwData[idx].name}</span>
                          </div>
                          <span
                            className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                            style={{ backgroundColor: `${colors[idx]}15`, color: colors[idx] }}
                          >
                            {rwData[idx].pop}
                          </span>
                        </div>
                      );
                    })}
                  </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Legend;
