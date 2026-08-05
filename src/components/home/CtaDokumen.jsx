import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FileText, ArrowRight, Shield, Clock, CheckCircle } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const CtaDokumen = () => {
  const { isDark } = useTheme();

  const features = [
    {
      icon: Shield,
      title: "Aman & Terpercaya",
      description: "Data Anda dilindungi dan dijamin kerahasiaannya",
    },
    {
      icon: Clock,
      title: "Cepat Diproses",
      description: "Setiap pengajuan diproses maks. 3 hari kerja",
    },
    {
      icon: CheckCircle,
      title: "Status Terlacak",
      description: "Pantau perkembangan pengajuan Anda secara real-time",
    },
  ];

  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background dengan overlay gradien */}
      <div className={`absolute inset-0 transition-colors duration-500 ${
        isDark
          ? "bg-gradient-to-r from-emerald-950 via-slate-950 to-teal-950"
          : "bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600"
      }`}>
        <div className="absolute inset-0 opacity-10">
          <svg
            className="w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <pattern
              id="grid"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="10"
                cy="10"
                r="1.5"
                fill="white"
                className="opacity-30"
              />
            </pattern>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          {/* Kiri: Teks */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex-1 text-center lg:text-left text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
            >
              <FileText className="w-4 h-4" />
              Layanan Pengaduan & Dokumen
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4"
            >
              Ada Pengaduan / Butuh <br />
              <span className="text-yellow-300">Layanan Desa?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-white/90 text-base md:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Sampaikan pengaduan warga atau ajukan dokumen secara daring. Lebih cepat, mudah, dan transparan.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link
                to="/pengajuandokumen"
                className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-emerald-700 font-bold rounded-xl hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Isi Form Pengaduan
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Kanan: Fitur */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
            className="flex-1 w-full max-w-md mx-auto lg:mx-0"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 shadow-xl">
              <h3 className="text-white font-bold text-lg mb-6 text-center">
                Keunggulan Layanan Digital
              </h3>
              <div className="space-y-5">
                {features.map((feature, idx) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + idx * 0.1, duration: 0.5 }}
                      className="flex items-start gap-4 bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors duration-300 group"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold text-sm">
                          {feature.title}
                        </h4>
                        <p className="text-white/70 text-xs leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CtaDokumen;
