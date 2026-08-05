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
  Moon,
  ChevronDown
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme, isDark } = useTheme();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdowns, setMobileDropdowns] = useState({});

  const menuItems = [
    { name: "Beranda", path: "/", icon: Home },
    {
      name: "Profil",
      icon: Building2,
      isDropdown: true,
      subItems: [
        { name: "Profil Desa", path: "/profil", icon: Building2 },
        { name: "Aparat Desa", path: "/aparat", icon: Users },
        { name: "Statistik", path: "/statistik", icon: BarChart3 },
      ],
    },
    { name: "Peta Interaktif", path: "/village-map", icon: Map },
    { name: "Berita", path: "/berita", icon: Newspaper },
    { name: "UMKM", path: "/umkm", icon: Store },
    {
      name: "Layanan Warga",
      icon: FileText,
      isDropdown: true,
      subItems: [
        { name: "Pengaduan & Layanan", path: "/pengajuandokumen", icon: FileText },
        { name: "CCTV Pemantauan", path: "/cctv", icon: Video },
      ],
    },
  ];

  const toggleMobileDropdown = (name) => {
    setMobileDropdowns((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  // Deteksi scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Tutup menu mobile & dropdown saat pindah halaman
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [window.location.pathname]);

  // Animasi variants untuk mobile menu
  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0, transition: { duration: 0.3 } },
    visible: { opacity: 1, height: "auto", transition: { duration: 0.3 } },
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isDark
        ? isScrolled
          ? "bg-[#032213]/95 backdrop-blur-md border-b border-emerald-950 shadow-xl text-white"
          : "bg-[#032213]/85 backdrop-blur-sm border-b border-transparent text-white"
        : isScrolled
          ? "bg-[#0f4a29]/95 backdrop-blur-md shadow-lg border-b border-emerald-800/50 text-white"
          : "bg-[#0f4a29]/80 backdrop-blur-sm border-b border-transparent text-white"
        }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img
              src="https://cdn.digitaldesa.com/uploads/profil/32.01.26.2007/common/300_bogor.png"
              alt="Logo Desa Sukamanah"
              className="w-10 h-10 object-contain group-hover:scale-105 transition-transform"
            />
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-white">
                Desa Wisata <span className="text-emerald-300">Alam</span>
              </span>
              <span className="block text-[10px] font-medium -mt-0.5 text-emerald-200/80">
                Sukamanah, Megamendung
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden xl:flex items-center space-x-1 xl:space-x-1.5">
            {menuItems.map((item) => {
              if (item.isDropdown) {
                const isSubActive = item.subItems.some((sub) => window.location.pathname === sub.path);
                const isOpenDropdown = activeDropdown === item.name;

                return (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(item.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-2 text-xs font-semibold rounded-lg transition-all duration-200 cursor-pointer ${isSubActive || isOpenDropdown
                        ? "bg-emerald-800/60 text-emerald-200 font-bold border border-emerald-500/30"
                        : "text-emerald-100 hover:bg-emerald-800/40 hover:text-white"
                        }`}
                    >
                      <item.icon className="w-3.5 h-3.5" />
                      <span>{item.name}</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-200 ${isOpenDropdown ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpenDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.15 }}
                          className={`absolute top-full left-0 mt-1 w-52 rounded-xl shadow-xl border p-2 z-50 ${isDark
                            ? "bg-slate-900 border-slate-800 text-white"
                            : "bg-[#0f4a29] border-emerald-800 text-white"
                            }`}
                        >
                          {item.subItems.map((sub) => (
                            <NavLink
                              key={sub.name}
                              to={sub.path}
                              className={({ isActive }) =>
                                `flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${isActive
                                  ? "bg-emerald-800/80 text-emerald-300 font-bold border border-emerald-500/20"
                                  : "text-emerald-100 hover:bg-emerald-800/40 hover:text-white"
                                }`
                              }
                              onClick={() => setActiveDropdown(null)}
                            >
                              <sub.icon className="w-3.5 h-3.5 text-emerald-200/60" />
                              <span>{sub.name}</span>
                            </NavLink>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 px-2.5 xl:px-3 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${isActive
                      ? "bg-emerald-800/60 text-emerald-200 font-bold border border-emerald-500/30"
                      : "text-emerald-100 hover:bg-emerald-800/40 hover:text-white"
                    }`
                  }
                >
                  <item.icon className="w-3.5 h-3.5" />
                  {item.name}
                </NavLink>
              );
            })}

            {/* Global Theme Switcher Button (☀️ Cerah / 🌙 Gelap) */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-xl border flex items-center gap-1.5 text-xs font-bold transition-all ml-1 ${isDark
                ? "bg-emerald-950/80 hover:bg-emerald-900 border-emerald-800 text-yellow-400"
                : "bg-emerald-800/80 hover:bg-emerald-700 border-emerald-600 text-yellow-300"
                }`}
              title={isDark ? "Ubah ke Mode Cerah" : "Ubah ke Mode Gelap"}
            >
              {isDark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-yellow-300" />}
              <span className="hidden xl:inline">{isDark ? "Cerah" : "Gelap"}</span>
            </button>

            {/* Tombol Login Admin */}
            <Link
              to="/admin/login"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl bg-emerald-950 hover:bg-emerald-900 text-white transition-all duration-200 border border-emerald-800 shadow-sm ml-1 group"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span>Admin</span>
            </Link>
          </div>

          {/* Right Section: Mobile Toggle */}
          <div className="flex items-center gap-2 xl:hidden">
            {/* Mobile Theme Switcher */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg border text-xs font-bold transition-all ${isDark
                ? "bg-emerald-950/80 border-emerald-805 border-emerald-800 text-yellow-400"
                : "bg-emerald-800/80 border-emerald-600 text-yellow-300"
                }`}
            >
              {isDark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-yellow-300" />}
            </button>

            {/* Mobile Admin Link Shortcut */}
            <Link
              to="/admin/login"
              className="flex items-center gap-1 px-2.5 py-2 text-xs font-bold rounded-lg bg-emerald-950 text-white border border-emerald-800"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Admin</span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg transition-all duration-200 text-white hover:bg-emerald-800/40"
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
              className="xl:hidden overflow-hidden"
            >
              <div className="border-t py-4 space-y-1 border-emerald-800/30">
                {menuItems.map((item) => {
                  if (item.isDropdown) {
                    const isSubActive = item.subItems.some((sub) => window.location.pathname === sub.path);
                    const isOpenMobile = !!mobileDropdowns[item.name];

                    return (
                      <div key={item.name} className="space-y-1">
                        <button
                          onClick={() => toggleMobileDropdown(item.name)}
                          className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer ${isSubActive
                            ? "bg-emerald-800/60 text-emerald-200 font-bold"
                            : "text-emerald-100 hover:bg-emerald-800/40"
                            }`}
                        >
                          <div className="flex items-center gap-3">
                            <item.icon className="w-5 h-5 text-emerald-200/60" />
                            <span>{item.name}</span>
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${isOpenMobile ? "rotate-180" : ""
                              }`}
                          />
                        </button>

                        <AnimatePresence>
                          {isOpenMobile && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="pl-6 space-y-1 overflow-hidden"
                            >
                              {item.subItems.map((sub) => (
                                <NavLink
                                  key={sub.name}
                                  to={sub.path}
                                  className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${isActive
                                      ? "bg-emerald-800/80 text-emerald-300 font-bold"
                                      : "text-emerald-100/80 hover:bg-emerald-800/40 hover:text-white"
                                    }`
                                  }
                                  onClick={() => setIsOpen(false)}
                                >
                                  <sub.icon className="w-4 h-4 text-emerald-200/50" />
                                  <span>{sub.name}</span>
                                </NavLink>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <NavLink
                      key={item.name}
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${isActive
                          ? "bg-emerald-800/60 text-emerald-200 font-bold"
                          : "text-emerald-100 hover:bg-emerald-800/40"
                        }`
                      }
                      onClick={() => setIsOpen(false)}
                    >
                      <item.icon className="w-5 h-5" />
                      {item.name}
                    </NavLink>
                  );
                })}

                {/* Mobile Theme & Admin Controls */}
                <div className="pt-3 grid grid-cols-2 gap-2">
                  <button
                    onClick={toggleTheme}
                    className="flex items-center justify-center gap-2 p-2.5 rounded-xl border text-xs font-bold bg-emerald-950/80 border-emerald-800 text-yellow-400"
                  >
                    {isDark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-yellow-300" />}
                    <span>{isDark ? "Mode Cerah" : "Mode Gelap"}</span>
                  </button>

                  <Link
                    to="/admin/login"
                    className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-emerald-950 text-white font-bold text-xs border border-emerald-800"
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