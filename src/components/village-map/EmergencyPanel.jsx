import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Bell, Phone, X, Ambulance, Flame, Shield, Users, Building2 } from "lucide-react";

const contactIcons = {
  Ambulance: <Ambulance className="w-3.5 h-3.5" />,
  Flame: <Flame className="w-3.5 h-3.5" />,
  Shield: <Shield className="w-3.5 h-3.5" />,
  Building2: <Building2 className="w-3.5 h-3.5" />,
  Users: <Users className="w-3.5 h-3.5" />,
};

const emergencyContacts = [
  { name: "Ambulans Desa", icon: "Ambulance", phone: "0812-3456-7890", color: "#ef4444" },
  { name: "Pemadam Kebakaran", icon: "Flame", phone: "0821-1234-5678", color: "#f97316" },
  { name: "Polsek Megamendung", icon: "Shield", phone: "0831-7890-1234", color: "#3b82f6" },
  { name: "Puskesmas Megamendung", icon: "Building2", phone: "0851-2345-6789", color: "#22c55e" },
  { name: "Linmas Desa", icon: "Users", phone: "0878-9012-3456", color: "#8b5cf6" },
];

const EmergencyPanel = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-16 right-0 w-72 glass-dark rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-red-500/10"
          >
            <div className="p-4 border-b border-white/5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">Kontak Darurat</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-6 h-6 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            </div>
            <div className="p-3 space-y-2">
              {emergencyContacts.map((contact, i) => (
                <motion.a
                  key={contact.name}
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-all duration-200 group"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                    style={{ backgroundColor: `${contact.color}15` }}
                  >
                    <div style={{ color: contact.color }}>
                      {contactIcons[contact.icon] || <Phone className="w-3.5 h-3.5" />}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-200 truncate">{contact.name}</p>
                    <p className="text-[10px] text-gray-500 font-mono">{contact.phone}</p>
                  </div>
                </motion.a>
              ))}
            </div>
            <div className="p-3 pt-0">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative w-full py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-red-500 text-white text-xs font-semibold shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden group"
              >
                <span className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute -inset-1 rounded-xl bg-red-500/30 animate-ping opacity-20" />
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping relative z-10" />
                <span className="relative z-10 font-semibold">Hubungi Darurat</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-600 to-red-500 text-white shadow-2xl shadow-red-500/30 flex items-center justify-center relative overflow-hidden"
        style={{ boxShadow: "0 0 20px rgba(239,68,68,0.4), 0 0 60px rgba(239,68,68,0.15)" }}
      >
        <span className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 hover:opacity-100 transition-opacity" />
        <span
          className="absolute -inset-2 rounded-2xl bg-red-500/20 opacity-30"
          style={{ animation: "ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite" }}
        />
        <Bell className="w-6 h-6 relative z-10" />
      </motion.button>
    </div>
  );
};

export default EmergencyPanel;
