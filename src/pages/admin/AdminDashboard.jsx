import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Store,
  FileText,
  Video,
  Download,
  CheckCircle,
  Clock,
  TrendingUp,
  ShieldCheck,
  Activity,
  Heart,
  Newspaper
} from "lucide-react";
import { getInitialWargaData, getInitialLaporanData } from "../../data/adminData";
import { getInitialUmkmData } from "../../data/umkmData";
import { getInitialBeritaData } from "../../data/beritaData";
import { cctvDataList } from "../../data/villageMapData";
import { exportToCSV } from "../../utils/exportCsv";

const AdminDashboard = () => {
  const [wargaList] = useState(getInitialWargaData());
  const [laporanList] = useState(getInitialLaporanData());
  const [umkmList] = useState(getInitialUmkmData());
  const [beritaList] = useState(getInitialBeritaData());

  const totalPenduduk = wargaList.length;
  const cctvAktif = cctvDataList.length; // 5 Kamera CCTV Live

  const maleCount = wargaList.filter((w) => w.gender === "Laki-laki").length;
  const femaleCount = wargaList.filter((w) => w.gender === "Perempuan").length;
  const bpjsKisCount = wargaList.filter((w) => w.bpjs === "Aktif (KIS)").length;
  const bpjsMandiriCount = wargaList.filter((w) => w.bpjs === "Aktif (Mandiri)").length;
  const bpjsInactiveCount = wargaList.filter((w) => w.bpjs === "Tidak Aktif").length;

  const handleExportAll = () => {
    exportToCSV("rekap_ringkasan_desa_sukamanah", [
      { Kategori: "Total Penduduk (Proyeksi)", Jumlah: totalPenduduk },
      { Kategori: "Warga Terdata (Real)", Jumlah: wargaList.length },
      { Kategori: "Jumlah Laki-laki", Jumlah: maleCount },
      { Kategori: "Jumlah Perempuan", Jumlah: femaleCount },
      { Kategori: "BPJS Aktif (KIS)", Jumlah: bpjsKisCount },
      { Kategori: "BPJS Aktif (Mandiri)", Jumlah: bpjsMandiriCount },
      { Kategori: "Total UMKM Active", Jumlah: umkmList.length },
      { Kategori: "Total Laporan Masuk", Jumlah: laporanList.length },
      { Kategori: "CCTV Pemantauan Live", Jumlah: cctvAktif },
      { Kategori: "Total Artikel Berita", Jumlah: beritaList.length },
    ]);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-green-900/40 via-slate-900 to-slate-900 border border-green-500/30 p-6 rounded-3xl">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <span>Dashboard Overview</span>
            <ShieldCheck className="w-6 h-6 text-green-400" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Ringkasan data pintar kependudukan ({wargaList.length} Warga), pengaduan warga, UMKM, dan keamanan 5 CCTV Desa Sukamanah.
          </p>
        </div>
        <button
          onClick={handleExportAll}
          className="flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-green-600/30 transition-all self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Rekap (CSV)</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Stat 1 */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Total Penduduk</span>
            <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-center text-emerald-400">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white mt-3">{totalPenduduk.toLocaleString("id-ID")} Jiwa</p>
          <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1 font-semibold">
            <TrendingUp className="w-3 h-3" />
            <span>105 Data Warga Terdata Real</span>
          </p>
        </motion.div>

        {/* Stat 2 */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Rekap UMKM Desa</span>
            <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-center text-emerald-400">
              <Store className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white mt-3">{umkmList.length} Usaha</p>
          <p className="text-[11px] text-emerald-400 mt-1 font-semibold">
            {umkmList.filter((u) => u.status === "Disetujui").length} Disetujui, {umkmList.filter((u) => u.status !== "Disetujui").length} Pending
          </p>
        </motion.div>

        {/* Stat 3 */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Total Laporan Warga</span>
            <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-center text-amber-400">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white mt-3">{laporanList.length} Laporan</p>
          <p className="text-[11px] text-amber-400 mt-1 flex items-center gap-1 font-semibold">
            <Clock className="w-3 h-3" />
            <span>{laporanList.filter((l) => l.status === "Baru").length} Masuk Perlu Respon</span>
          </p>
        </motion.div>

        {/* Stat 4 */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">CCTV Pemantauan Live</span>
            <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/30 rounded-xl flex items-center justify-center text-cyan-400">
              <Video className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white mt-3">{cctvAktif} Kamera Live</p>
          <p className="text-[11px] text-cyan-400 mt-1 flex items-center gap-1 font-semibold">
            <CheckCircle className="w-3 h-3" />
            <span>100% Online Siaran RW 01-05</span>
          </p>
        </motion.div>

        {/* Stat 5 */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-5"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Publikasi Berita</span>
            <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-500/30 rounded-xl flex items-center justify-center text-indigo-400">
              <Newspaper className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white mt-3">{beritaList.length} Artikel</p>
          <p className="text-[11px] text-indigo-400 mt-1 flex items-center gap-1 font-semibold">
            <CheckCircle className="w-3 h-3" />
            <span>Terbit di Portal Publik</span>
          </p>
        </motion.div>
      </div>

      {/* Synchronized Demographic Summary Cards */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400" />
          <span>Ringkasan Sinkronisasi Demografi Admin & Statistik</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400">Rasio Laki-laki</span>
            <p className="text-lg font-black text-emerald-400 mt-0.5">{maleCount} Warga ({Math.round((maleCount / wargaList.length) * 100)}%)</p>
          </div>
          <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400">Rasio Perempuan</span>
            <p className="text-lg font-black text-pink-400 mt-0.5">{femaleCount} Warga ({Math.round((femaleCount / wargaList.length) * 100)}%)</p>
          </div>
          <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400">BPJS Aktif (KIS)</span>
            <p className="text-lg font-black text-emerald-400 mt-0.5">{bpjsKisCount} Warga</p>
          </div>
          <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400">BPJS Mandiri / Non</span>
            <p className="text-lg font-black text-amber-400 mt-0.5">{bpjsMandiriCount} / {bpjsInactiveCount} Warga</p>
          </div>
        </div>
      </div>

      {/* Data Tables Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Laporan Terbaru */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-400" />
            <span>Laporan Masuk Terbaru</span>
          </h3>
          <div className="space-y-2">
            {laporanList.map((lap) => (
              <div
                key={lap.id}
                className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-bold text-white">{lap.pelapor}</p>
                  <p className="text-[11px] text-slate-400">{lap.jenis} • {lap.tanggal}</p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    lap.status === "Baru"
                      ? "bg-red-500/20 text-red-400 border border-red-500/30"
                      : lap.status === "Diproses"
                      ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                      : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  }`}
                >
                  {lap.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Data Warga Terbaru */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
            <Users className="w-4 h-4 text-emerald-400" />
            <span>Sampel Kependudukan Warga (105 Total)</span>
          </h3>
          <div className="space-y-2">
            {wargaList.slice(0, 5).map((w) => (
              <div
                key={w.id}
                className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-bold text-white">{w.nama}</p>
                  <p className="text-[11px] text-slate-400">NIK: {w.nik} • {w.rw}</p>
                </div>
                <span className="text-[11px] text-slate-300 bg-slate-800 px-2 py-0.5 rounded font-mono">
                  {w.bpjs}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
