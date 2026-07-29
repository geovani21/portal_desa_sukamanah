import { motion } from "framer-motion";
import { Users, UserCog, User, ChevronRight } from "lucide-react";

const StrukturOrganisasi = () => {
  // Dummy data struktur organisasi
  const strukturData = {
    kepalaDesa: {
      name: "Slamet Riyadi, S.Sos.",
      position: "Kepala Desa",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=center",
    },
    sekretaris: {
      name: "Dwi Lestari, S.Pd.",
      position: "Sekretaris Desa",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=center",
    },
    kasi: [
      { name: "Budi Santoso, S.E.", position: "Kasi Pemerintahan", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=center" },
      { name: "Siti Rahayu, A.Md.", position: "Kasi Kesejahteraan", photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=center" },
      { name: "Agus Setiawan, S.T.", position: "Kasi Pembangunan", photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=center" },
    ],
    kaur: [
      { name: "Maya Anggraeni, S.Sos.", position: "Kaur Keuangan", photo: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&h=200&fit=crop&crop=center" },
      { name: "Hadi Susanto", position: "Kaur Perencanaan", photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=center" },
      { name: "Eko Prasetyo", position: "Kaur Umum", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=center" },
    ],
    kepalaDusun: [
      { name: "Supriyanto", position: "Kepala Dusun 1", photo: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=200&h=200&fit=crop&crop=center" },
      { name: "Tuti Setiawati", position: "Kepala Dusun 2", photo: "https://images.unsplash.com/photo-1544717302-de2939b7ef71?w=200&h=200&fit=crop&crop=center" },
      { name: "Basuki Rahmat", position: "Kepala Dusun 3", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=center" },
    ],
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
    }),
  };

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
            Struktur <span className="text-green-600">Organisasi</span>
          </h2>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
            Hierarki pemerintahan Desa SUK
          </p>
          <div className="w-20 h-1 bg-green-600 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Diagram Struktur */}
        <div className="relative">
          {/* Garis penghubung vertikal utama */}
          <div className="hidden md:block absolute left-1/2 top-0 w-0.5 h-16 bg-green-300 -translate-x-1/2" />

          {/* Kepala Desa */}
          <motion.div
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            className="flex justify-center mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center border-2 border-green-200 hover:shadow-xl transition-shadow duration-300 max-w-xs w-full">
              <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-3 bg-gray-100 border-4 border-green-100">
                <img
                  src={strukturData.kepalaDesa.photo}
                  alt={strukturData.kepalaDesa.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-base font-bold text-gray-900">{strukturData.kepalaDesa.name}</h3>
              <p className="text-sm text-green-600 font-semibold">{strukturData.kepalaDesa.position}</p>
              <div className="mt-2 flex justify-center">
                <span className="inline-flex items-center gap-1 px-3 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                  <UserCog className="w-3 h-3" />
                  Pimpinan
                </span>
              </div>
            </div>
          </motion.div>

          {/* Garis penghubung vertikal bawah */}
          <div className="hidden md:block absolute left-1/2 top-[calc(100%-4rem)] w-0.5 h-12 bg-green-300 -translate-x-1/2" />

          {/* Sekretaris */}
          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            className="flex justify-center mb-12"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center border-2 border-green-100 hover:shadow-xl transition-shadow duration-300 max-w-xs w-full">
              <div className="w-16 h-16 rounded-full overflow-hidden mx-auto mb-3 bg-gray-100 border-4 border-green-50">
                <img
                  src={strukturData.sekretaris.photo}
                  alt={strukturData.sekretaris.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-sm font-bold text-gray-900">{strukturData.sekretaris.name}</h3>
              <p className="text-xs text-green-600 font-semibold">{strukturData.sekretaris.position}</p>
            </div>
          </motion.div>

          {/* Garis penghubung bercabang */}
          <div className="hidden md:block relative h-12 mb-8">
            <div className="absolute left-1/2 top-0 w-0.5 h-full bg-green-300 -translate-x-1/2" />
            <div className="absolute left-[20%] top-1/2 w-[60%] h-0.5 bg-green-300" />
          </div>

          {/* Kasi, Kaur, Kepala Dusun */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Kasi */}
            <motion.div
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              className="space-y-4"
            >
              <div className="bg-green-50 rounded-xl p-4 text-center border border-green-200">
                <Users className="w-5 h-5 text-green-600 mx-auto mb-1" />
                <h4 className="text-sm font-bold text-gray-800">Kepala Seksi</h4>
              </div>
              {strukturData.kasi.map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow p-4 text-center hover:shadow-md transition-shadow duration-200">
                  <div className="w-12 h-12 rounded-full overflow-hidden mx-auto mb-2 bg-gray-100">
                    <img src={item.photo} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <h5 className="text-xs font-semibold text-gray-800">{item.name}</h5>
                  <p className="text-[10px] text-gray-500">{item.position}</p>
                </div>
              ))}
            </motion.div>

            {/* Kaur */}
            <motion.div
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              className="space-y-4"
            >
              <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-200">
                <User className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                <h4 className="text-sm font-bold text-gray-800">Kepala Urusan</h4>
              </div>
              {strukturData.kaur.map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow p-4 text-center hover:shadow-md transition-shadow duration-200">
                  <div className="w-12 h-12 rounded-full overflow-hidden mx-auto mb-2 bg-gray-100">
                    <img src={item.photo} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <h5 className="text-xs font-semibold text-gray-800">{item.name}</h5>
                  <p className="text-[10px] text-gray-500">{item.position}</p>
                </div>
              ))}
            </motion.div>

            {/* Kepala Dusun */}
            <motion.div
              custom={4}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              className="space-y-4"
            >
              <div className="bg-purple-50 rounded-xl p-4 text-center border border-purple-200">
                <Users className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                <h4 className="text-sm font-bold text-gray-800">Kepala Dusun</h4>
              </div>
              {strukturData.kepalaDusun.map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow p-4 text-center hover:shadow-md transition-shadow duration-200">
                  <div className="w-12 h-12 rounded-full overflow-hidden mx-auto mb-2 bg-gray-100">
                    <img src={item.photo} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <h5 className="text-xs font-semibold text-gray-800">{item.name}</h5>
                  <p className="text-[10px] text-gray-500">{item.position}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Legenda */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-12 flex flex-wrap justify-center gap-4 text-xs text-gray-500"
          >
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-green-200 rounded-full" />
              Kepala Desa
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-green-100 rounded-full" />
              Sekretaris
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-blue-100 rounded-full" />
              Kasi / Kaur
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-purple-100 rounded-full" />
              Kepala Dusun
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StrukturOrganisasi;