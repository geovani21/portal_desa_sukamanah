import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { Sprout, Flower2, Compass, ArrowUpRight, X } from "lucide-react";

const PotensiDesa = () => {
  const { isDark } = useTheme();
  const [selectedPotensi, setSelectedPotensi] = useState(null);

  const potensiList = [
    {
      id: 1,
      title: "Sektor Pertanian & Edamame",
      summary: "Produsen dan pusat budidaya kacang edamame berkelanjutan yang menopang ekonomi lokal, serta menjadi pusat praktikum pembelajaran agrikultur nasional.",
      details: "Desa Sukamanah, yang terletak di wilayah Kecamatan Megamendung, memiliki potensi unggulan yang sangat mendukung sektor pertanian yaitu Kacang Edamame.\n\nProduk kacang e-damame Desa Sukamanah, menghasilkan Edamame dengan kualitas istimewa. Memiliki ciri khas bentuk yang besar, padat serta rasa manis alami. Dipanen langsung dari kebun di dataran tinggi Megamendung. Camilan kaya protein yang ditanam dengan standar perawatan yang baik. Produk ini tidak hanya dikenal sebagai camilan sehat, tetapi juga sebagai hasil bumi yang memiliki nilai ekonomi tinggi bagi masyarakat Desa. Selain menjadi produk pangan sehat bagi masyarakat, potensi ini juga dikembangkan untuk meningkatkan ekonomi warga lokal melalui sistem pertanian yang berkesinambungan.",
      icon: Sprout,
      color: "from-emerald-600 to-teal-500",
      image: "https://cdn.digitaldesa.com/uploads/profil/32.01.26.2007/berita/4f50acd0dd44ba3664f8cbcbe771044a.jpeg",
      tag: "Pertanian",
    },
    {
      id: 2,
      title: "Pengelolaan BUMDes Mandiri",
      summary: "Tata kelola BUMDes Sukamanah dinilai sangat sukses dalam mengembangkan unit usaha desa hingga sering menjadi percontohan studi tiru daerah lain.",
      details: "Potensi budidaya Bunga Krisan di Desa Sukamanah, Megamendung sangat menjanjikan karena wilayah ini telah ditetapkan sebagai sentra flori berbasis ekspor ke Jepang dengan varietas unggulan seperti Krisan Salju Putih. Didukung oleh fasilitas greenhouse modern dari Kementerian Pertanian RI seluas 1.024 m², produksi bunga kini lebih stabil tanpa bergantung cuaca untuk memenuhi tingginya permintaan domestik seperti dekorasi hotel dan pernikahan yang bisa melonjak hingga tiga kali lift pada musim tertentu. Selain bernilai ekonomi tinggi melalui penjualan komoditas, kawasan hamparan rumah kaca ini juga diintegrasikan by BUMDes menjadi destinasi agrowisata edukasi (Kampung Flori) yang memanfaatkan lanskap asri Megamendung untuk menarik wisatawan Puncak Bogor.",
      icon: Flower2,
      color: "from-emerald-600 to-teal-500",
      image: "https://inilahonline.com/wp-content/uploads/2022/10/Bunga-Krisan-1.jpg",
      tag: "Ekonomi Desa",
    },
    {
      id: 3,
      title: "Geografis & Agrowisata",
      summary: "Berada di dataran tinggi Megamendung yang beriklim sejuk, membuka peluang emas bagi pengembangan agrowisata dan destinasi desa wisata alam.",
      details: "Desa Sukamanah terletak di wilayah Kecamatan Megamendung, Kabupaten Bogor, Provinsi Jawa Barat, dengan posisi astronomis dan geografis yang berada di dalam kawasan dataran tinggi Puncak Bogor. Secara topografi, desa ini berada di ketinggian sekitar 700 meter di atas permukaan laut (dpl) dengan bentang alam yang didominasi oleh perbukitan terjal dan tanah vulkanis yang sangat subur. Kondisi geografis ini membuat Desa Sukamanah memiliki iklim yang sejuk dengan suhu harian rata-rata berkisar antara 27°C hingga 32°C, serta curah hujan yang cukup tinggi sepanjang tahun. Berdasarkan posisi administratifnya, pusat pemerintahan desa berpusat di Jalan Cikopo Selatan, Kampung Pasir Muncang, di mana wilayah desa ini berbatasan langsung dengan Kecamatan Sukaraja di sebelah utara, Kecamatan Ciawi di sebelah selatan dan barat, serta Kecamatan Cisarua di sebelah timur. Karakteristik geografis yang strategis dan berhawa sejuk inilah yang menjadi faktor utama pendukung majunya sektor agribisnis lokal, seperti budidaya bunga krisan ekspor dan pertanian holtikultura yang dikelola oleh masyarakat setempat.",
      icon: Compass,
      color: "from-emerald-600 to-teal-500",
      image: "https://sukamanah-gegerbitung.desa.id/desa/upload/artikel/sedang_1630479925_sedang_1549419108_desa.jpg",
      tag: "Geografis",
    },
  ];

  return (
    <section className={`py-20 md:py-28 relative overflow-hidden transition-all duration-500 ${isDark
        ? "bg-[#040812] text-white border-t border-slate-900"
        : "bg-gradient-to-b from-white to-slate-50 text-slate-900 border-t border-slate-100"
      }`}>
      {/* Decorative Blur Elements */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-4 border ${isDark ? "bg-emerald-950/80 border-emerald-500/30 text-emerald-400" : "bg-emerald-50 border-emerald-200 text-emerald-700"
              }`}
          >
            <span>✨ Keunggulan Desa Sukamanah</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 ${isDark ? "text-white" : "text-slate-900"
              }`}
          >
            Potensi Lokal & <span className="text-emerald-600">Karakteristik Desa</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`text-sm md:text-base leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"
              }`}
          >
            Mengenal lebih dekat pilar ekonomi, kreativitas warga, dan kekayaan alam yang menjadi ciri khas dan kebanggaan Desa Sukamanah Megamendung.
          </motion.p>
        </div>

        {/* Grid Potensi */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {potensiList.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => setSelectedPotensi(item)}
                className={`group rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col h-full cursor-pointer hover:-translate-y-1.5 ${isDark
                    ? "bg-[#0b1329] border-slate-800 hover:border-emerald-500/40 shadow-xl"
                    : "bg-white border-slate-200/90 hover:border-emerald-500 shadow-md hover:shadow-xl"
                  }`}
              >
                {/* Visual Image */}
                <div className="w-full relative aspect-video overflow-hidden bg-slate-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-[10px] font-bold text-white px-2.5 py-1 rounded-md border border-white/10 uppercase tracking-wider">
                    {item.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center bg-gradient-to-br ${item.color} shadow-lg text-white`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className={`text-lg font-bold transition-colors ${isDark ? "text-white group-hover:text-emerald-400" : "text-slate-900 group-hover:text-emerald-600"
                      }`}>
                      {item.title}
                    </h3>
                    <p className={`text-xs leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"
                      }`}>
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-500 transition-colors">
                      <span>Lihat Detail Potensi</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modal Detail Potensi */}
      <AnimatePresence>
        {selectedPotensi && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPotensi(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={`relative w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border z-10 max-h-[90vh] flex flex-col ${isDark ? "bg-[#0b1329] border-slate-800 text-white" : "bg-white border-slate-200 text-slate-900"
                }`}
            >
              {/* Header Visual */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-950 shrink-0">
                <img
                  src={selectedPotensi.image}
                  alt={selectedPotensi.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Close Button */}
                <button
                  onClick={() => setSelectedPotensi(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center border border-white/20 transition-all cursor-pointer hover:rotate-90 duration-300"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-block bg-emerald-600 text-[10px] font-bold text-white px-2.5 py-1 rounded-md uppercase tracking-wider mb-2">
                    {selectedPotensi.tag}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    {selectedPotensi.title}
                  </h3>
                </div>
              </div>

              {/* Body Content */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${selectedPotensi.color} text-white shadow-lg shrink-0`}>
                    <selectedPotensi.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold opacity-60">Fokus Karakteristik</h4>
                    <p className="text-sm font-semibold">{selectedPotensi.tag}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h5 className="font-extrabold text-base">Deskripsi Detail:</h5>
                  <p className={`text-sm leading-relaxed whitespace-pre-line ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                    {selectedPotensi.details}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className={`p-4 px-6 sm:px-8 border-t flex justify-end shrink-0 ${isDark ? "border-slate-800 bg-[#0d1733]" : "border-slate-100 bg-slate-50"
                }`}>
                <button
                  onClick={() => setSelectedPotensi(null)}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Tutup Detail
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PotensiDesa;
