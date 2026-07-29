import { motion, AnimatePresence } from "framer-motion";
import { emergencyContacts } from "../../data/mapData";
import { useState } from "react";

const EmergencyPanel = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const contactIcons = {
    Ambulance: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    Flame: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
      </svg>
    ),
    Shield: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    Building2: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    Users: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  };

  return (
    <motion.div
      initial={false}
      animate={{ width: isExpanded ? 280 : 48 }}
      transition={{ type: "spring", damping: 25, stiffness: 250 }}
      className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-red-200/80 overflow-hidden"
    >
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-full flex items-center gap-2.5 px-3 py-3 ${
          isExpanded ? "border-b border-red-100" : ""
        } transition-colors duration-200`}
        aria-label={isExpanded ? "Sembunyikan kontak darurat" : "Tampilkan kontak darurat"}
      >
        <div className="relative flex-shrink-0">
          <div className="w-8 h-8 bg-gradient-to-br from-red-50 to-red-100 rounded-xl flex items-center justify-center">
            {/* Animated warning icon */}
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, -5, 5, 0],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg className="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </motion.div>
          </div>
          {!isExpanded && (
            <motion.span 
              className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </div>
        {isExpanded && (
          <div className="text-left flex-1 min-w-0">
            <p className="text-sm font-bold text-gray-900">Darurat</p>
            <p className="text-[10px] text-gray-500">Hubungi segera</p>
          </div>
        )}
      </button>

      {/* Contact list with staggered animation */}
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="p-3 space-y-2"
        >
          <AnimatePresence>
            {emergencyContacts.map((contact, index) => {
              const IconComponent = contactIcons[contact.icon] || contactIcons.Building2;
              return (
                <motion.a
                  key={contact.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-red-50 transition-all duration-200 group"
                >
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                  style={{ backgroundColor: `${contact.color}15` }}
                >
                  <div style={{ color: contact.color }}>{IconComponent}</div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-800 truncate">
                    {contact.name}
                  </p>
                  <p className="text-[10px] text-gray-500 truncate">
                    {contact.description}
                  </p>
                </div>
                <span
                  className="text-xs font-bold font-mono flex-shrink-0"
                  style={{ color: contact.color }}
                >
                  {contact.phone}
                </span>
                </motion.a>
              );
            })}
          </AnimatePresence>

          {/* Call to action with neon glow pulse animation */}
          <div className="mt-2 pt-2 border-t border-red-100">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="relative w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white text-xs font-semibold rounded-xl transition-all duration-200 overflow-hidden group animate-pulse-glow"
            >
              {/* Pulse ring */}
              <span className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Animated pulse */}
              <motion.span 
                className="absolute -inset-2 rounded-xl bg-red-500/40"
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 0, 0.3],
                }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              />
              <svg className="w-4 h-4 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="relative z-10">Hubungi Darurat</span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default EmergencyPanel;
