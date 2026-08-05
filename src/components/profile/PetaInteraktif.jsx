import { motion } from "framer-motion";
import VillageMap from "../village-map/VillageMap";
import { desaInfo } from "../../data/mapData";
import { Users, Home, Layers, Maximize2, MapPin, Navigation, Info } from "lucide-react";

const PetaInteraktif = () => {
  return (
    <section className="py-12 md:py-20 bg-[#03060d] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white mb-3 tracking-tight">
            Peta <span className="text-cyan-400">Interaktif Desa</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto">
            Pantau aset desa, perangkat keamanan, batas wilayah RW, dan status darurat warga secara realtime di Desa {desaInfo.name}
          </p>
          <div className="w-20 h-1 bg-cyan-500 mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
        </motion.div>

        {/* Futuristic Map Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative h-[650px] md:h-[720px] rounded-3xl overflow-hidden border border-cyan-900/50 shadow-[0_0_40px_rgba(6,182,212,0.15)] bg-[#050914]"
        >
          <VillageMap />
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <div className="bg-[#080e1c] rounded-2xl p-5 text-center border border-cyan-950/80 shadow-lg hover:border-cyan-500/30 transition-all">
            <div className="w-10 h-10 bg-cyan-950/60 rounded-xl flex items-center justify-center mx-auto mb-3 text-cyan-400 border border-cyan-500/30">
              <Users className="w-5 h-5" />
            </div>
            <p className="text-2xl md:text-3xl font-extrabold text-white mb-0.5">{desaInfo.population.toLocaleString("id-ID")}</p>
            <p className="text-xs text-gray-400 font-medium">Total Penduduk</p>
          </div>

          <div className="bg-[#080e1c] rounded-2xl p-5 text-center border border-cyan-950/80 shadow-lg hover:border-emerald-500/30 transition-all">
            <div className="w-10 h-10 bg-emerald-950/60 rounded-xl flex items-center justify-center mx-auto mb-3 text-emerald-400 border border-emerald-500/30">
              <Home className="w-5 h-5" />
            </div>
            <p className="text-2xl md:text-3xl font-extrabold text-white mb-0.5">{desaInfo.families}</p>
            <p className="text-xs text-gray-400 font-medium">Kepala Keluarga</p>
          </div>

          <div className="bg-[#080e1c] rounded-2xl p-5 text-center border border-cyan-950/80 shadow-lg hover:border-purple-500/30 transition-all">
            <div className="w-10 h-10 bg-purple-950/60 rounded-xl flex items-center justify-center mx-auto mb-3 text-purple-400 border border-purple-500/30">
              <Layers className="w-5 h-5" />
            </div>
            <p className="text-2xl md:text-3xl font-extrabold text-white mb-0.5">{desaInfo.rwCount}</p>
            <p className="text-xs text-gray-400 font-medium">Wilayah RW</p>
          </div>

          <div className="bg-[#080e1c] rounded-2xl p-5 text-center border border-cyan-950/80 shadow-lg hover:border-emerald-500/30 transition-all">
            <div className="w-10 h-10 bg-emerald-950/60 rounded-xl flex items-center justify-center mx-auto mb-3 text-emerald-400 border border-emerald-500/30">
              <Maximize2 className="w-5 h-5" />
            </div>
            <p className="text-2xl md:text-3xl font-extrabold text-white mb-0.5">{desaInfo.area}</p>
            <p className="text-xs text-gray-400 font-medium">Luas Wilayah</p>
          </div>
        </motion.div>

        {/* Location Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-6"
        >
          <div className="bg-[#080e1c] rounded-2xl p-5 md:p-6 border border-cyan-950/80 shadow-lg">
            <div className="flex flex-col sm:flex-row items-center justify-around gap-5 text-center sm:text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-950 rounded-xl flex items-center justify-center text-cyan-400 border border-cyan-500/30 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Lokasi Utama</p>
                  <p className="text-sm font-bold text-white">{desaInfo.name}</p>
                </div>
              </div>

              <div className="hidden sm:block w-px h-10 bg-gray-800" />

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-950 rounded-xl flex items-center justify-center text-emerald-400 border border-emerald-500/30 flex-shrink-0">
                  <Navigation className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Wilayah</p>
                  <p className="text-sm font-bold text-white">Kec. {desaInfo.subdistrict}, {desaInfo.regency}</p>
                </div>
              </div>

              <div className="hidden sm:block w-px h-10 bg-gray-800" />

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-950 rounded-xl flex items-center justify-center text-purple-400 border border-purple-500/30 flex-shrink-0">
                  <Info className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Batas Desa</p>
                  <p className="text-sm font-bold text-white">Utara: {desaInfo.borderNorth} • Timur: {desaInfo.borderEast}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PetaInteraktif;
