import { motion } from "framer-motion";
import { Calendar, MapPin, Building2 } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const SejarahDesa = () => {
  const { isDark } = useTheme();

  const sejarahData = {
    title: "Sejarah Desa Sukamanah",
    content: [
      "Desa Sukamanah resmi terbentuk pada tahun 1982 melalui proses pemekaran wilayah. Nama 'Sukamanah' sendiri memiliki makna mendalam, yaitu 'Senang di Hati', yang mencerminkan tekad warga untuk membangun lingkungan yang harmonis, damai, dan membawa kenyamanan bagi setiap penduduknya.",
      "Sejak awal pembentukan, roda pemerintahan pertama kali dipimpin oleh Pejabat Sementara (Pjs) Bapak U. Sanusi selama tiga tahun. Kemudian pada tahun 1985, Desa Sukamanah menyelenggarakan Pemilihan Kepala Desa (Pilkades) pertamanya dan memilih Bapak M. Husni sebagai Kepala Desa definitif pertama yang memimpin hingga tahun 1993.",
      "Secara administratif, Desa Sukamanah awalnya berada di bawah Kecamatan Cisarua, sebelum akhirnya masuk ke dalam wilayah Kecamatan Megamendung yang dibentuk pada tahun 1992. Wilayah lereng pegunungan yang asri menjadikan Sukamanah sangat kaya akan potensi pertanian, perkebunan teh, dan budidaya kopi lokal.",
      "Kini, Desa Sukamanah telah berkembang pesat menjadi salah satu Desa Mandiri percontohan di Kabupaten Bogor. Dengan BUMDes yang aktif mengelola layanan air bersih mandiri serta Pasar Desa Pasir Muncang, Sukamanah terus bertransformasi mengadopsi konsep Smart Village melalui integrasi peta digital spasial, pengawasan CCTV keamanan, dan digitalisasi pelayanan warga.",
    ],
    established: "1982",
    area: "4.52 km²",
    population: "5.840 jiwa",
    villages: "5 RW / 20 RT",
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
