import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { Users, Video, MapPin, ChevronRight, ShieldCheck } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { getInitialWargaData } from "../../data/adminData";
import { cctvDataList } from "../../data/villageMapData";

const StatistikSingkat = () => {
  const { isDark } = useTheme();

  const totalWargaSample = getInitialWargaData().length;
  const totalCctvCount = cctvDataList.length; // 5 Kamera CCTV Live

  const statistikData = [
    {
      id: 1,
      label: "Total Penduduk",
      value: 5840,
      icon: Users,
      color: "emerald",
      bgColor: "bg-emerald-500/10",
      iconColor: "text-emerald-500",
      suffix: " jiwa",
    },
    {
      id: 2,
      label: "Warga Terdata (Sample)",
      value: totalWargaSample,
      icon: ShieldCheck,
      color: "green",
      bgColor: "bg-emerald-500/10",
      iconColor: "text-emerald-500",
      suffix: " warga",
    },
    {
      id: 3,
      label: "CCTV Pemantauan Live",
      value: totalCctvCount,
      icon: Video,
      color: "cyan",
      bgColor: "bg-cyan-500/10",
      iconColor: "text-cyan-400",
      suffix: " kamera",
    },
    {
      id: 4,
      label: "Wilayah RW (20 RT)",
      value: 5,
      icon: MapPin,
      color: "purple",
      bgColor: "bg-purple-500/10",
      iconColor: "text-purple-500",
      suffix: " RW",
    },
  ];

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" });

  const [counters, setCounters] = useState(
    statistikData.map(() => 0)
  );

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const stepTime = 20;
      const steps = duration / stepTime;

      const newCounters = statistikData.map((item) => {
        const increment = item.value / steps;
        let current = 0;
        const interval = setInterval(() => {
          current += increment;
          if (current >= item.value) {
            current = item.value;
            clearInterval(interval);
          }
          setCounters((prev) => {
            const idx = statistikData.findIndex((d) => d.id === item.id);
            const newArr = [...prev];
            newArr[idx] = Math.floor(current);
            return newArr;
          });
        }, stepTime);
        return interval;
      });

      return () => {
        newCounters.forEach((interval) => clearInterval(interval));
      };
    }
  }, [isInView]);

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section ref={sectionRef} className={`py-16 md:py-24 transition-colors duration-500 ${
      isDark ? "bg-[#040812] text-white" : "bg-white text-gray-900"
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row justify-between items-center mb-12 md:mb-16"
        >
          <div className="text-center sm:text-left">
            <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>
              Statistik <span className="text-emerald-600">Ringkasan Desa</span>
            </h2>
            <p className={`text-sm md:text-base ${isDark ? "text-slate-400" : "text-gray-600"}`}>
              Data kependudukan real, 5 CCTV live, dan potensi Desa Sukamanah
            </p>
          </div>
          <Link
            to="/statistik"
            className="group inline-flex items-center gap-2 mt-4 sm:mt-0 text-emerald-500 font-semibold hover:text-emerald-400 transition-colors duration-200 text-sm"
          >
            Lihat Statistik Lengkap
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>

        {/* Grid Statistik */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {statistikData.map((item, index) => {
            const Icon = item.icon;
            const counterValue = counters[index] || 0;

            return (
              <motion.div
                key={item.id}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.2 },
                }}
                className={`group rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 p-6 md:p-8 text-center border ${
                  isDark
                    ? "bg-slate-900 border-slate-800 text-white"
                    : "bg-white border-gray-100 text-gray-900"
                }`}
              >
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 ${item.bgColor} rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className={`w-8 h-8 ${item.iconColor}`} />
                </div>

                <div className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-1 ${isDark ? "text-white" : "text-gray-900"}`}>
                  {counterValue.toLocaleString("id-ID")}
                  <span className={`text-sm font-medium ml-1 ${isDark ? "text-slate-400" : "text-gray-500"}`}>
                    {item.suffix}
                  </span>
                </div>

                <p className={`text-sm font-medium ${isDark ? "text-slate-300" : "text-gray-600"}`}>
                  {item.label}
                </p>

                <div className="w-12 h-0.5 bg-emerald-500/40 mx-auto mt-3 group-hover:bg-emerald-500 transition-colors duration-300" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatistikSingkat;