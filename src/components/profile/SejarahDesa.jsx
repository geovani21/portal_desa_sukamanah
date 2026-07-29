import { motion } from "framer-motion";
import { Calendar, MapPin, Building2 } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const SejarahDesa = () => {
  const { isDark } = useTheme();

  const sejarahData = {
    title: "Sejarah Desa Sukamanah",
    content: [
      "Desa Sukamanah didirikan pada tahun 1945, bertepatan dengan momentum kemerdekaan Republik Indonesia. Nama Sukamanah memiliki arti tanah damai yang membawa keberkahan dan kesejahteraan bagi masyarakat setempat.",
      "Pada awal berdirinya, desa ini terdiri dari 3 dusun dengan jumlah penduduk sekitar 500 jiwa. Mata pencaharian utama masyarakat adalah bertani dan bercocok tanam, dengan komoditas utama padi, jagung, dan sayuran khas pegunungan.",
      "Seiring perkembangan zaman, Desa Sukamanah terus bertransformasi. Pada tahun 1990, dibangun infrastruktur dasar seperti jalan desa, irigasi, dan fasilitas pendidikan. Tahun 2000-an, desa mulai mengembangkan potensi UMKM lokal dan sektor pariwisata.",
      "Kini, Desa Sukamanah telah menjadi desa digital yang modern dengan fasilitas pemantauan keamanan publik CCTV, jaringan peta interaktif spasial, serta pelayanan administrasi terpadu berbasis aplikasi online.",
    ],
    established: "1945",
    area: "4.5 km²",
    population: "5.840 jiwa",
    villages: "5 RW / 24 RT",
  };

  return (
    <section className={`py-16 md:py-24 transition-colors duration-500 ${
      isDark ? "bg-[#040812] text-white" : "bg-white text-gray-900"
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
            Sejarah <span className="text-green-600">Desa Sukamanah</span>
          </h2>
          <div className="w-20 h-1 bg-green-600 mx-auto rounded-full" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex-1 space-y-4"
          >
            {sejarahData.content.map((paragraph, idx) => (
              <p key={idx} className={`leading-relaxed text-sm md:text-base ${isDark ? "text-slate-300" : "text-gray-600"}`}>
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="lg:w-80 flex-shrink-0"
          >
            <div className={`rounded-2xl p-6 md:p-8 border shadow-sm ${
              isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-gray-50 border-gray-100 text-gray-900"
            }`}>
              <h3 className="text-lg font-bold mb-4">Informasi Desa</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className={`text-xs ${isDark ? "text-slate-400" : "text-gray-500"}`}>Tahun Berdiri</p>
                    <p className="text-sm font-semibold">{sejarahData.established}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className={`text-xs ${isDark ? "text-slate-400" : "text-gray-500"}`}>Luas Wilayah</p>
                    <p className="text-sm font-semibold">{sejarahData.area}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className={`text-xs ${isDark ? "text-slate-400" : "text-gray-500"}`}>Jumlah Penduduk</p>
                    <p className="text-sm font-semibold">{sejarahData.population}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className={`text-xs ${isDark ? "text-slate-400" : "text-gray-500"}`}>Wilayah Administratif</p>
                    <p className="text-sm font-semibold">{sejarahData.villages}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SejarahDesa;
