import { motion } from "framer-motion";
import { Target, CheckCircle } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const VisiMisi = () => {
  const { isDark } = useTheme();

  const visiData = {
    visi: "Mewujudkan Desa Sukamanah yang Maju, Mandiri, dan Berdaya Saing melalui Pemanfaatan Teknologi Smart Village dan Partisipasi Aktif Masyarakat.",
    misi: [
      "Meningkatkan kualitas pelayanan publik yang transparan, cepat, dan akuntabel melalui digitalisasi administrasi desa.",
      "Mengembangkan potensi ekonomi lokal dengan memberdayakan UMKM dan produk unggulan desa.",
      "Mewujudkan tata kelola pemerintahan desa yang partisipatif, melibatkan masyarakat dalam setiap pengambilan keputusan.",
      "Meningkatkan kualitas sumber daya manusia melalui pendidikan, pelatihan, dan pemberdayaan masyarakat.",
      "Membangun infrastruktur desa yang memadai untuk mendukung pertumbuhan ekonomi dan kesejahteraan masyarakat.",
      "Menjaga kelestarian lingkungan dan budaya lokal sebagai aset berharga desa.",
    ],
  };

  return (
    <section className={`py-16 md:py-24 transition-colors duration-500 ${
      isDark ? "bg-[#040812] text-white" : "bg-gray-50 text-gray-900"
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-3 ${isDark ? "text-white" : "text-gray-900"}`}>
            Visi & <span className="text-green-600">Misi</span>
          </h2>
          <p className={`max-w-2xl mx-auto text-sm md:text-base ${isDark ? "text-slate-400" : "text-gray-600"}`}>
            Arah dan langkah strategis pembangunan Desa Sukamanah
          </p>
          <div className="w-20 h-1 bg-green-600 mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Visi */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex-1"
          >
            <div className={`rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 md:p-8 border h-full ${
              isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-gray-100 text-gray-900"
            }`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                  <Target className="w-6 h-6 text-emerald-500" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold">Visi</h3>
              </div>
              <p className={`leading-relaxed text-base md:text-lg font-medium ${isDark ? "text-slate-200" : "text-gray-700"}`}>
                "{visiData.visi}"
              </p>
            </div>
          </motion.div>

          {/* Misi */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex-1"
          >
            <div className={`rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 md:p-8 border h-full ${
              isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-gray-100 text-gray-900"
            }`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-emerald-500" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold">Misi</h3>
              </div>
              <ul className="space-y-3">
                {visiData.misi.map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * idx, duration: 0.3 }}
                    className={`flex items-start gap-3 text-sm md:text-base ${isDark ? "text-slate-300" : "text-gray-700"}`}
                  >
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisiMisi;