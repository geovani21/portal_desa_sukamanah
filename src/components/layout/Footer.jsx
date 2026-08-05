import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Copyright,
  ArrowUp,
  ShieldCheck
} from "lucide-react";
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { isDark } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={`transition-colors duration-500 select-none ${
      isDark ? "bg-slate-950 text-slate-100 border-t border-slate-900" : "bg-slate-900 text-white"
    }`}>
      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {/* Kolom 1: Logo & Deskripsi */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <img 
                src="https://cdn.digitaldesa.com/uploads/profil/32.01.26.2007/common/300_bogor.png" 
                alt="Logo Desa Sukamanah" 
                className="w-10 h-10 object-contain" 
              />
              <div>
                <span className="text-lg font-bold text-white">
                  Portal Desa <span className="text-emerald-400">Wisata</span>
                </span>
                <p className="text-xs text-slate-400 -mt-0.5">Desa Sukamanah</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Portal resmi Desa Sukamanah yang menyediakan informasi publik, pelayanan masyarakat,
              dan layanan digital pintar secara terpadu.
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href="#"
                className="w-9 h-9 bg-slate-800/80 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors duration-300 border border-slate-700"
                aria-label="Facebook"
              >
                <FaFacebook className="w-4 h-4 text-slate-400 hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-slate-800/80 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors duration-300 border border-slate-700"
                aria-label="Instagram"
              >
                <FaInstagram className="w-4 h-4 text-slate-400 hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-slate-800/80 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors duration-300 border border-slate-700"
                aria-label="YouTube"
              >
                <FaYoutube className="w-4 h-4 text-slate-400 hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-slate-800/80 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors duration-300 border border-slate-700"
                aria-label="Twitter"
              >
                <FaTwitter className="w-4 h-4 text-slate-400 hover:text-white transition-colors" />
              </a>
            </div>
          </motion.div>

          {/* Kolom 2: Informasi Kontak */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-white">Kontak Kantor Desa</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-slate-400 hover:text-white transition-colors">
                <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>Jl. Raya Sukamanah No. 1, Kec. Megamendung, Kab. Bogor, Jawa Barat</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>(0251) 8245-678</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>layanan@desasukamanah.id</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Senin - Jumat: 08.00 - 16.00 WIB</span>
              </li>
            </ul>
          </motion.div>

          {/* Kolom 3: Tautan Cepat */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-white">Tautan Cepat</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/profil"
                  className="text-slate-400 hover:text-emerald-400 transition-colors duration-200 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                  Profil Desa & Peta
                </Link>
              </li>
              <li>
                <Link
                  to="/village-map"
                  className="text-slate-400 hover:text-emerald-400 transition-colors duration-200 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-teal-400 rounded-full" />
                  Peta Interaktif Smart Village
                </Link>
              </li>
              <li>
                <Link
                  to="/aparat"
                  className="text-slate-400 hover:text-emerald-400 transition-colors duration-200 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                  Aparat Pemerintahan
                </Link>
              </li>
              <li>
                <Link
                  to="/statistik"
                  className="text-slate-400 hover:text-emerald-400 transition-colors duration-200 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                  Statistik Demografi
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/login"
                  className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors duration-200 flex items-center gap-2 mt-2 pt-2 border-t border-slate-800"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Portal Admin Perangkat Desa
                </Link>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Copyright className="w-4 h-4" />
              <span>
                {currentYear} Portal Desa Sukamanah. All rights reserved.
              </span>
            </div>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800/80 hover:bg-emerald-600 rounded-lg text-sm text-slate-300 hover:text-white transition-all duration-300 border border-slate-700 group"
              aria-label="Kembali ke atas"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
              Kembali ke Atas
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;