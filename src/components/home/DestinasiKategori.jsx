import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const DestinasiKategori = () => {
  const { isDark } = useTheme();

  const destinasiList = [
    {
      id: "pegunungan",
      title: "Wisata Alam Pegunungan",
      tag: "Pegunungan & Panorama",
      summary: "Panorama alam indah khas kaki gunung dengan letak geografis strategis.",
      description: "Desa Sukamanah menawarkan keindahan alam pegunungan berselimut kabut dengan udara sejuk yang menyegarkan. Berada di kaki gunung kawasan wisata Puncak, destinasi ini sangat populer untuk jalur trekking santai dan berkemah menikmati pemandangan alam.",
      image: "https://catatankge.com/wp-content/uploads/2021/09/IMG_20210919_0846432-scaled.jpg",
      location: "Lereng Pegunungan, Sukamanah",
    },
    {
      id: "agro",
      title: "Wisata Agro & Kampung Flori",
      tag: "Kampung Flori & Krisan",
      summary: "Sentra hortikultura & budidaya bunga krisan berstandar ekspor.",
      description: "Desa Sukamanah dikembangkan sebagai salah satu sentra hortikultura dan florikultura unggulan di Megamendung. Terdapat pusat budidaya bunga krisan berstandar ekspor yang sangat edukatif untuk agrowisata keluarga dan pelajar.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIdPmSa3YPNUifsMMYC2SjFuFkneZ-refwY14fBzZN2A&s=10",
      location: "Kampung Flori",
    },
    {
      id: "sejarah",
      title: "Wisata Alam Arca Domas Pangrango",
      tag: "Situs Arca Domas",
      summary: "Menyimpan peninggalan bersejarah Arca Domas yang sarat makna budaya lokal.",
      description: "Menyimpan situs budaya lokal peninggalan masa lalu berupa Arca Domas Pangrango. Situs arkeologi ini bernilai sejarah tinggi dan sarat makna spiritual, dikelilingi keasrian alam kaki Gunung Gede Pangrango yang menenangkan.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8PuFiUFg0vmcDMJ0rwa5ruHJ5Nrt8x6SdQQ4K6K5312AdOyGxLT21pI8&s=10",
      location: "Situs Arca Domas",
    },
    {
      id: "agribisnis",
      title: "Potensi Agribisnis & Eduwisata",
      tag: "Edukasi Tani & Agribisnis",
      summary: "Edukasi budidaya sayuran segar dan kacang-kacangan di lahan subur.",
      description: "Didukung oleh tanah vulkanis yang subur and aktivitas pertanian lokal yang kuat. Wisatawan dapat belajar langsung mengenai budidaya sayuran segar serta kacang-kacangan berkualitas tinggi dan memanen langsung di kebun.",
      image: "https://asset.kompas.com/crops/Y_dTv9bhyTl_3LSqdpfqo6AFCOg=/0x498:1080x1218/750x500/data/photo/2022/07/12/62cd2e8a8a1f0.jpg",
      location: "Lahan Pertanian",
    },
    {
      id: "talaga-biru",
      title: "Talaga Biru Sukamanah",
      tag: "Telaga & Relaksasi",
      summary: "Pesona telaga alami berair biru jernih yang tenang dan damai.",
      description: "Talaga Biru adalah danau alami tersembunyi dengan air biru jernih menakjubkan. Suasana sepi, rindangnya pepohonan, serta udara sejuk menjadikannya destinasi favorit untuk healing dan berpiknik santai di tepi air.",
      image: "https://asset.kompas.com/crops/jngDJNX3PalpLjvqwnT6C7Vh63Q=/0x35:719x515/750x500/data/photo/2021/06/03/60b8d270e96e9.jpg",
      location: "Blok Telaga",
    },
    {
      id: "curug-cilember",
      title: "Curug Cilember",
      tag: "Air Terjun & Outbound",
      summary: "Tujuh tingkatan air terjun dikelilingi hutan pinus rindang dan sejuk.",
      description: "Air terjun menawan dengan tujuh tingkatan eksotis yang dikelilingi vegetasi hutan hujan tropis. Dilengkapi taman penangkaran kupu-kupu, jembatan gantung, camping ground, serta wahana outbound outbound keluarga.",
      image: "https://travelspromo.com/wp-content/uploads/2019/12/Curug-7-Cilember-1200x900.jpg",
      location: "Kampung Cilember",
    },
    {
      id: "puncak-pinus",
      title: "Puncak Pinus Megamendung",
      tag: "Camping & Hutan Pinus",
      summary: "Bumi perkemahan asri di bawah rindangnya jajaran pohon pinus tinggi.",
      description: "Area camping ground populer yang menyajikan panorama alam Puncak dari ketinggian. Wisatawan dapat mendirikan tenda, bersantai di hammock di sela pohon pinus, dan menikmati udara malam pegunungan yang dingin menyejukkan.",
      image: "https://static.promediateknologi.id/crop/0x0:0x0/750x500/photo/p1/1071/2025/02/05/insta-savenet_InstagramPost_ditamanpinus_3552988267480264156-479770184.jpg",
      location: "Puncak Pinus",
    },
  ];

  return (
    <section id="destinasi-kategori" className={`py-20 md:py-28 relative overflow-hidden transition-colors duration-500 ${
      isDark ? "bg-[#040812] border-t border-slate-900" : "bg-gradient-to-b from-slate-50 to-white border-t border-slate-100"
    }`}>
      {/* Decorative blurred spots */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-4 border ${
              isDark ? "bg-emerald-950/80 border-emerald-500/30 text-emerald-400" : "bg-emerald-50 border-emerald-200 text-emerald-700"
            }`}
          >
            <span>🌿 Keindahan Alam Sukamanah</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Destinasi Unggulan <span className="text-emerald-600">Wisata Alam</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`text-sm md:text-base leading-relaxed ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Temukan surga wisata alam terbaik kami yang dikelola dengan konsep ekowisata berkelanjutan,
            melestarikan keasrian alam dan memberdayakan masyarakat lokal.
          </motion.p>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {destinasiList.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col h-full hover:-translate-y-2 ${
                isDark
                  ? "bg-[#091122]/70 border-slate-800 hover:border-emerald-500/40 shadow-2xl"
                  : "bg-white border-slate-200/80 hover:border-emerald-500 shadow-xl"
              }`}
            >
              {/* Image Banner */}
              <div className="relative aspect-video overflow-hidden bg-slate-950">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80" />
                <span className="absolute top-4 left-4 bg-emerald-600/90 text-[10px] font-bold text-white px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/10 uppercase tracking-widest shadow-md">
                  {item.tag}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className={`text-xl font-bold transition-colors duration-300 ${
                    isDark ? "text-white group-hover:text-emerald-400" : "text-slate-900 group-hover:text-emerald-600"
                  }`}>
                    {item.title}
                  </h3>

                  <p className={`text-xs md:text-sm leading-relaxed ${
                    isDark ? "text-slate-400" : "text-gray-600"
                  }`}>
                    {item.summary}
                  </p>

                  {/* Tourism specific attributes */}
                  <div className={`pt-2 text-xs font-semibold ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-800/10 dark:border-slate-100/5">
                  <button
                    onClick={() => {
                      const bookWidget = document.getElementById("booking-tiket");
                      if (bookWidget) {
                        bookWidget.scrollIntoView({ behavior: "smooth" });
                        // auto select destination
                        const selectEl = document.getElementById("booking-destination-select");
                        if (selectEl) {
                          selectEl.value = item.id;
                          // trigger native change
                          selectEl.dispatchEvent(new Event("change", { bubbles: true }));
                        }
                      }
                    }}
                    className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 hover:text-emerald-500 hover:gap-3 transition-all cursor-pointer"
                  >
                    <span>Booking Sekarang</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinasiKategori;
