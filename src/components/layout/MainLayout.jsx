import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useTheme } from '../../context/ThemeContext';

const MainLayout = ({ children }) => {
  const { isDark } = useTheme();
  const location = useLocation();
  const isMapPage = location.pathname === "/village-map";

  return (
    <div className={`flex flex-col min-h-screen transition-colors duration-500 ${
      isDark ? "bg-[#040812] text-slate-100" : "bg-white text-slate-800"
    } ${isMapPage ? "h-screen overflow-hidden" : ""}`}>
      {/* Navbar Sticky */}
      <Navbar />

      {/* Main Content dengan animasi transisi */}
      <motion.main
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className={`flex-grow ${isMapPage ? "pt-0 h-full overflow-hidden" : "pt-16 md:pt-20"}`}
      >
        {children}
      </motion.main>

      {/* Footer */}
      {!isMapPage && <Footer />}
    </div>
  );
};

export default MainLayout;