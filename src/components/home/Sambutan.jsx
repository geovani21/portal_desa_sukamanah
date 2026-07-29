import { motion } from "framer-motion";
import { Quote, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

const Sambutan = () => {
  const { isDark } = useTheme();

  const sambutanData = {
    name: "Bapak Slamet Riyadi",
    position: "Kepala Desa Sukamanah",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
    message:
      "Assalamu'alaikum warahmatullahi wabarakatuh.\n\nPuji syukur kita panjatkan ke hadirat Allah SWT atas segala rahmat dan karunia-Nya, sehingga Portal Desa Sukamanah dapat hadir sebagai wujud komitmen kami dalam memberikan pelayanan publik yang lebih baik, transparan, dan akuntabel.\n\nDengan adanya portal ini, kami berharap seluruh masyarakat dapat dengan mudah mengakses informasi desa, menyampaikan aspirasi, serta memantau perkembangan desa secara real-time. Ini adalah langkah nyata kami menuju desa yang cerdas dan maju.\n\nMari bersama-sama kita bangun Desa Sukamanah menjadi desa yang lebih baik, lebih maju, dan lebih sejahtera.\n\nWassalamu'alaikum warahmatullahi wabarakatuh.",
    signature: "Slamet Riyadi",
  };

  return (
    <section className={`py-16 md:py-20 transition-colors duration-500 ${
      isDark ? "bg-[#040812] text-white" : "bg-gradient-to-b from-white to-green-50/50 text-gray-800"
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Kiri: Foto Kepala Desa */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative">
              {/* Foto dengan bingkai - 3:4 portrait */}
              <div className={`relative w-64 md:w-72 lg:w-80 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 ${
                isDark ? "border-slate-800" : "border-white"
              }`}>
                <img
                  src={sambutanData.photo}
                  alt={sambutanData.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              {/* Badge jabatan */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                viewport={{ once: true }}
                className={`absolute -bottom-2 -right-2 rounded-xl shadow-xl px-4 py-2 border ${
                  isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-gray-100 text-gray-800"
                }`}
              >
                <p className="text-xs text-gray-400">Jabatan</p>
                <p className={`text-sm font-bold ${isDark ? "text-emerald-400" : "text-gray-800"}`}>{sambutanData.position}</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Kanan: Sambutan */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            {/* Nama dan jabatan */}
            <div className="mb-4">
              <h2 className={`text-2xl md:text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
                {sambutanData.name}
              </h2>
              <p className="text-emerald-500 font-medium text-sm md:text-base">
                {sambutanData.position}
              </p>
            </div>

            {/* Pesan sambutan */}
            <div className="relative">
              <div className="pl-2">
                {sambutanData.message.split("\n\n").map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * idx + 0.4, duration: 0.4 }}
                    viewport={{ once: true }}
                    className={`leading-relaxed ${idx > 0 ? "mt-3" : ""} ${
                      isDark ? "text-slate-300" : "text-gray-700"
                    }`}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>
            </div>

            {/* Tanda tangan */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.4 }}
              viewport={{ once: true }}
              className="mt-6 flex items-center gap-4"
            >
              <div className="flex-1 h-px bg-gradient-to-r from-emerald-600/30 to-transparent" />
              <p className={`text-sm font-medium whitespace-nowrap ${isDark ? "text-slate-400" : "text-gray-500"}`}>
                {sambutanData.signature}
              </p>
              <div className="flex-1 h-px bg-gradient-to-l from-emerald-600/30 to-transparent" />
            </motion.div>

            {/* Tombol lihat profil aparat */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.4 }}
              viewport={{ once: true }}
              className="mt-6"
            >
              <Link
                to="/aparat"
                className="inline-flex items-center gap-2 text-emerald-500 font-semibold hover:text-emerald-400 transition-colors group text-sm"
              >
                Lihat Seluruh Aparat Desa
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Sambutan;