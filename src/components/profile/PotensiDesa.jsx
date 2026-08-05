import { motion } from "framer-motion";
import { Sprout, Trees, Fish, Hammer, Mountain, Utensils, Droplet, Factory } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const PotensiDesa = () => {
  const { isDark } = useTheme();

  const potensiData = [
    {
      id: 1,
      name: "Pertanian Organik",
      description: "Lahan pertanian seluas 200 hektar dengan sistem pertanian organik dan terintegrasi.",
      icon: Sprout,
      color: "green",
      bgColor: "bg-emerald-500/10",
      iconColor: "text-emerald-500",
    },
    {
      id: 2,
      name: "Wisata Alam",
      description: "Objek wisata alam yang indah dengan pemandangan pegunungan, air terjun, dan perkemahan.",
      icon: Mountain,
      color: "teal",
      bgColor: "bg-teal-500/10",
      iconColor: "text-teal-500",
    },
    {
      id: 3,
      name: "Perikanan Air Tawar",
      description: "Potensi perikanan air tawar dengan kolam ikan dan budidaya lele, nila, dan gurami.",
      icon: Fish,
      color: "emerald",
      bgColor: "bg-emerald-500/10",
      iconColor: "text-emerald-500",
    },
    {
      id: 4,
      name: "Kerajinan Tangan",
      description: "Kerajinan tangan khas desa dari bambu, rotan, dan kayu dengan desain modern.",
      icon: Hammer,
      color: "orange",
      bgColor: "bg-orange-500/10",
      iconColor: "text-orange-500",
    },
    {
      id: 5,
      name: "Agrowisata",
      description: "Wisata edukasi pertanian dengan kebun buah, sayuran, dan peternakan terpadu.",
      icon: Trees,
      color: "green",
      bgColor: "bg-emerald-500/10",
      iconColor: "text-emerald-500",
    },
    {
      id: 6,
      name: "Kuliner Lokal",
      description: "Beragam kuliner khas desa dengan cita rasa tradisional yang autentik.",
      icon: Utensils,
      color: "red",
      bgColor: "bg-red-500/10",
      iconColor: "text-red-500",
    },
    {
      id: 7,
      name: "Pengolahan Hasil Tani",
      description: "Industri pengolahan hasil pertanian menjadi produk bernilai tambah.",
      icon: Factory,
      color: "purple",
      bgColor: "bg-purple-500/10",
      iconColor: "text-purple-500",
    },
    {
      id: 8,
      name: "Sumber Daya Air",
      description: "Potensi sumber daya air untuk irigasi, pembangkit listrik mini, dan kebutuhan rumah tangga.",
      icon: Droplet,
      color: "cyan",
      bgColor: "bg-cyan-500/10",
      iconColor: "text-cyan-500",
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.06,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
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
            Potensi <span className="text-green-600">Unggulan Desa</span>
          </h2>
          <p className={`max-w-2xl mx-auto text-sm md:text-base ${isDark ? "text-slate-400" : "text-gray-600"}`}>
            Berbagai potensi unggulan yang dimiliki Desa Sukamanah untuk dikembangkan
          </p>
          <div className="w-20 h-1 bg-green-600 mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {potensiData.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-30px" }}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.2 },
                }}
                className={`group rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 p-6 text-center border ${
                  isDark
                    ? "bg-slate-900 border-slate-800 text-white hover:border-emerald-500/40"
                    : "bg-white border-gray-100 text-gray-900 hover:border-green-200"
                }`}
              >
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 ${item.bgColor} rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className={`w-8 h-8 ${item.iconColor}`} />
                </div>
                <h3 className={`text-base font-bold mb-2 transition-colors duration-300 ${
                  isDark ? "text-white group-hover:text-emerald-400" : "text-gray-900 group-hover:text-green-600"
                }`}>
                  {item.name}
                </h3>
                <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-gray-600"}`}>
                  {item.description}
                </p>
                <div className="w-12 h-0.5 bg-emerald-500/30 mx-auto mt-3 group-hover:bg-emerald-500 transition-colors duration-300" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PotensiDesa;