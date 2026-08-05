import { useTheme } from "../../context/ThemeContext";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const TestimoniPengunjung = () => {
  const { isDark } = useTheme();

  const reviews = [
    {
      id: 1,
      name: "Budi Santoso",
      role: "Wisatawan Keluarga",
      rating: 5,
      comment: "Curug Cilember sangat indah dan asri. Anak-anak suka sekali berenang di kolam bawah air terjun tingkat 7. Fasilitas toiletnya bersih dan penangkaran kupu-kupunya sangat mendidik. Top!",
      date: "Juli 2026",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    },
    {
      id: 2,
      name: "Andini Putri",
      role: "Backpacker & Trekker",
      rating: 5,
      comment: "Trekking ke Puncak Megamendung melelahkan tapi terbayar lunas dengan pemandangan sunrise di atas awan! Lahan campingnya sangat rapi dan aman. Direkomendasikan bagi pecinta alam.",
      date: "Juni 2026",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    },
    {
      id: 3,
      name: "Rian Hidayat",
      role: "Pecinta Fotografi",
      rating: 5,
      comment: "Situ Sukamanah memiliki suasana yang sangat magis di sore hari, pantulan cahaya matahari di danau sangat memukau. Sangat cocok untuk piknik santai dan berburu foto sunset yang dramatis.",
      date: "Mei 2026",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    },
  ];

  return (
    <section id="testimoni-pengunjung" className={`py-16 md:py-24 relative overflow-hidden transition-colors duration-500 ${
      isDark ? "bg-[#040812] border-t border-slate-900" : "bg-slate-50 border-t border-slate-100"
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-4 border ${
              isDark ? "bg-emerald-950/80 border-emerald-500/30 text-emerald-400" : "bg-emerald-50 border-emerald-200 text-emerald-700"
            }`}
          >
            <span>💬 Suara Pengunjung</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Apa Kata <span className="text-emerald-600">Mereka?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}
          >
            Ulasan jujur dari para wisatawan yang telah menikmati pesona dan kedamaian alam di Desa Sukamanah.
          </motion.p>
        </div>

        {/* Grid Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((rev, index) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`relative rounded-3xl p-6 md:p-8 border transition-all duration-300 ${
                  isDark
                    ? "bg-[#091122] border-slate-800 text-white hover:border-emerald-500/30"
                    : "bg-white border-slate-200 text-slate-900 hover:border-emerald-500/20"
                }`}
            >
              {/* Quote Mark Icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-emerald-500/10 pointer-events-none" />

              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className={`text-xs sm:text-sm leading-relaxed italic ${
                  isDark ? "text-slate-300" : "text-slate-700"
                }`}>
                  "{rev.comment}"
                </p>
              </div>

              {/* User Meta */}
              <div className="flex items-center gap-4 mt-8 pt-4 border-t border-slate-800/10 dark:border-slate-100/5">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-12 h-12 rounded-full object-cover border border-emerald-500/20 shadow-md"
                  loading="lazy"
                />
                <div>
                  <h4 className={`text-sm font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{rev.name}</h4>
                  <p className="text-2xs text-emerald-500 font-semibold">{rev.role}</p>
                  <p className={`text-[10px] ${isDark ? "text-slate-500" : "text-slate-400"}`}>{rev.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimoniPengunjung;
