import { motion } from "framer-motion";
import { Award, Users, User, MapPin, Briefcase } from "lucide-react";
import { getInitialAparatData } from "../../data/adminData";

const StrukturOrganisasi = () => {
  const aparatList = getInitialAparatData();

  // Kelompokkan aparat
  const pimpinan = aparatList.filter(
    (a) => a.jabatan.toLowerCase().includes("kepala desa") || a.jabatan.toLowerCase().includes("sekretaris")
  );

  const stafTeknis = aparatList.filter(
    (a) =>
      !a.jabatan.toLowerCase().includes("kepala desa") &&
      !a.jabatan.toLowerCase().includes("sekretaris") &&
      !a.jabatan.toLowerCase().includes("dusun")
  );

  const kewilayahan = aparatList.filter(
    (a) => a.jabatan.toLowerCase().includes("dusun")
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-slate-100/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-3">
            Aparatur <span className="text-green-600">Pemerintahan Desa</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base max-w-2xl mx-auto">
            Daftar perangkat desa, pelaksana teknis, dan kepala dusun yang melayani masyarakat Desa Sukamanah.
          </p>
          <div className="w-20 h-1 bg-green-600 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* 1. Pimpinan Desa */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6 justify-center">
            <Award className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-bold text-slate-800">Pimpinan Desa</h3>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-8 max-w-3xl mx-auto"
          >
            {pimpinan.map((item) => (
              <motion.div
                key={item.id}
                variants={cardVariants}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-6 text-center border border-emerald-100 hover:border-emerald-500/30 w-full sm:w-[260px] flex flex-col items-center group"
              >
                <div className="w-24 h-24 rounded-full overflow-hidden mb-4 bg-slate-100 border-4 border-emerald-50 shadow-inner group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={item.foto}
                    alt={item.nama}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-base font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors">{item.nama}</h4>
                <p className="text-xs text-emerald-600 font-bold mt-1 bg-emerald-50 px-3 py-1 rounded-full">{item.jabatan}</p>
                <span className="text-[11px] text-slate-400 font-mono mt-3">{item.telepon}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* 2. Staf Teknis */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6 justify-center">
            <Briefcase className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-bold text-slate-800">Staf & Pelaksana Teknis</h3>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
          >
            {stafTeknis.map((item) => (
              <motion.div
                key={item.id}
                variants={cardVariants}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 text-center border border-slate-100 hover:border-blue-500/20 flex flex-col items-center group"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden mb-3 bg-slate-100 border-2 border-slate-100 group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={item.foto}
                    alt={item.nama}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-sm font-bold text-slate-950 group-hover:text-blue-600 transition-colors">{item.nama}</h4>
                <p className="text-xs text-slate-500 font-medium mt-1">{item.jabatan}</p>
                <span className="text-[10px] text-slate-400 font-mono mt-2">{item.telepon}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* 3. Kepala Dusun (Kewilayahan) */}
        <div>
          <div className="flex items-center gap-2 mb-6 justify-center">
            <MapPin className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg font-bold text-slate-800">Pelaksana Kewilayahan (Kepala Dusun)</h3>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto"
          >
            {kewilayahan.map((item) => (
              <motion.div
                key={item.id}
                variants={cardVariants}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-5 text-center border border-purple-50 hover:border-purple-500/20 w-full sm:w-[220px] flex flex-col items-center group"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden mb-3 bg-slate-100 border-2 border-slate-100 group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={item.foto}
                    alt={item.nama}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h4 className="text-sm font-bold text-slate-950 group-hover:text-purple-600 transition-colors">{item.nama}</h4>
                <p className="text-xs text-purple-600 font-semibold mt-1 bg-purple-50 px-2 py-0.5 rounded">{item.jabatan}</p>
                <span className="text-[10px] text-slate-400 font-mono mt-2">{item.telepon}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StrukturOrganisasi;