import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Home,
  Building2,
  Map,
  Users,
  BarChart3,
  Newspaper,
  Store,
  Video,
  FileText,
  ShieldCheck,
  Sun,
  Moon
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme, isDark } = useTheme();

  const menuItems = [
    { name: "Beranda", path: "/", icon: Home },
    { name: "Profil Desa", path: "/profil", icon: Building2 },
    { name: "Peta Interaktif", path: "/village-map", icon: Map },
    { name: "Aparat", path: "/aparat", icon: Users },
    { name: "Statistik", path: "/statistik", icon: BarChart3 },
    { name: "Berita", path: "/berita", icon: Newspaper },
    { name: "UMKM", path: "/umkm", icon: Store },
    { name: "CCTV", path: "/cctv", icon: Video },
    { name: "Pengaduan & Layanan", path: "/pengajuandokumen", icon: FileText },
  ];

  // Deteksi scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Tutup menu mobile saat pindah halaman
  useEffect(() => {
    setIsOpen(false);
  }, [window.location.pathname]);

  // Animasi variants untuk mobile menu
  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0, transition: { duration: 0.3 } },
    visible: { opacity: 1, height: "auto", transition: { duration: 0.3 } },
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isDark
          ? isScrolled
            ? "bg-slate-950/95 backdrop-blur-md border-b border-slate-800 shadow-xl text-white"
            : "bg-slate-950/90 backdrop-blur-sm border-b border-slate-800/80 text-white"
          : isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg text-slate-800"
            : "bg-white/90 backdrop-blur-sm text-slate-800"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md group-hover:shadow-lg transition-shadow">
              SUK
            </div>
            <div className="hidden sm:block">
              <span className={`text-lg font-bold ${isDark ? "text-white" : "text-gray-800"}`}>
                Portal Desa <span className="text-green-500">Digital</span>
              </span>
              <span className={`block text-[10px] font-medium -mt-0.5 ${isDark ? "text-slate-400" : "text-gray-500"}`}>
                Desa Sukamanah
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
            {menuItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-2.5 xl:px-3 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
                    isDark
                      ? isActive
                        ? "bg-emerald-950/80 text-emerald-400 font-bold border border-emerald-500/30"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                      : isActive
                        ? "bg-green-50 text-green-600 font-bold"
                        : "text-gray-700 hover:bg-green-50 hover:text-green-600"
                  }`
                }
              >
                <item.icon className="w-3.5 h-3.5" />
                {item.name}
              </NavLink>
            ))}

            {/* Global Theme Switcher Button (☀️ Cerah / 🌙 Gelap) */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-xl border flex items-center gap-1.5 text-xs font-bold transition-all ml-1 ${
                isDark
                  ? "bg-slate-900 hover:bg-slate-800 border-slate-700 text-yellow-400"
                  : "bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800"
              }`}
              title={isDark ? "Ubah ke Mode Cerah" : "Ubah ke Mode Gelap"}
            >
              {isDark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
              <span className="hidden xl:inline">{isDark ? "Cerah" : "Gelap"}</span>
            </button>

            {/* Tombol Login Admin */}
            <Link
              to="/admin/login"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl bg-slate-900 hover:bg-slate-800 text-white transition-all duration-200 border border-slate-700 shadow-sm ml-1 group"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span>Admin</span>
            </Link>
          </div>

          {/* Right Section: Mobile Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Mobile Theme Switcher */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg border text-xs font-bold transition-all ${
                isDark
                  ? "bg-slate-900 border-slate-700 text-yellow-400"
                  : "bg-slate-100 border-slate-300 text-slate-800"
              }`}
            >
              {isDark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            {/* Mobile Admin Link Shortcut */}
            <Link
              to="/admin/login"
              className="flex items-center gap-1 px-2.5 py-2 text-xs font-bold rounded-lg bg-slate-900 text-white border border-slate-800"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Admin</span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-all duration-200 ${
                isDark ? "text-slate-200 hover:bg-slate-800" : "text-gray-700 hover:bg-green-50"
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={mobileMenuVariants}
              className="lg:hidden overflow-hidden"
            >
              <div className={`border-t py-4 space-y-1 ${isDark ? "border-slate-800" : "border-gray-100"}`}>
                {menuItems.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                        isDark
                          ? isActive
                            ? "bg-emerald-950/80 text-emerald-400 font-bold"
                            : "text-slate-300 hover:bg-slate-800"
                          : isActive
                            ? "bg-green-50 text-green-600 font-bold"
                            : "text-gray-700 hover:bg-green-50"
                      }`
                    }
                    onClick={() => setIsOpen(false)}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.name}
                  </NavLink>
                ))}

                {/* Mobile Theme & Admin Controls */}
                <div className="pt-3 grid grid-cols-2 gap-2">
                  <button
                    onClick={toggleTheme}
                    className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border text-xs font-bold ${
                      isDark ? "bg-slate-900 border-slate-700 text-yellow-400" : "bg-slate-100 border-slate-300 text-slate-800"
                    }`}
                  >
                    {isDark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
                    <span>{isDark ? "Mode Cerah" : "Mode Gelap"}</span>
                  </button>

                  <Link
                    to="/admin/login"
                    className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs border border-slate-700"
                    onClick={() => setIsOpen(false)}
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Login Admin</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;