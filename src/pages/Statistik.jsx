import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Users, GraduationCap, Briefcase, PieChart,
  TrendingUp, MapPin, BookOpen,
  Heart, Leaf, Building2, Store, Home, Shield,
  FileCheck, Activity, Award, Calendar, CheckCircle2, RefreshCw
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { getInitialWargaData } from "../data/adminData";

// Counter Component
const wargaData = getInitialWargaData();
const Counter = ({ value, suffix = "", duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = value / steps;
    let current = 0;

    const interval = setInterval(() => {
      current += increment;
      if (current >= value) {
        current = value;
        clearInterval(interval);
      }
      setCount(Math.floor(current));
    }, stepTime);

    return () => clearInterval(interval);
  }, [isInView, value, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString("id-ID")}{suffix}
    </span>
  );
};

// Progress Bar Component
const ProgressBar = ({ label, value, color = "emerald", max = 100, icon: Icon, isDark = false, unit = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });
  const percent = max > 0 ? Math.round((value / max) * 100) : 0;

  const colorMap = {
    green: "bg-emerald-500",
    blue: "bg-emerald-500",
    emerald: "bg-emerald-500",
    orange: "bg-orange-500",
    purple: "bg-purple-500",
    red: "bg-red-500",
    teal: "bg-teal-500",
    indigo: "bg-indigo-500",
    pink: "bg-pink-500",
    amber: "bg-amber-500",
    cyan: "bg-cyan-500",
  };

  return (
    <div ref={ref} className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          {Icon && <Icon className={`w-4 h-4 ${isDark ? "text-slate-400" : "text-gray-500"}`} />}
          <span className={`text-sm font-medium ${isDark ? "text-slate-300" : "text-gray-700"}`}>{label}</span>
        </div>
        <span className={`text-sm font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
          {value.toLocaleString("id-ID")}{unit}
        </span>
      </div>
      <div className={`w-full h-3 rounded-full overflow-hidden ${isDark ? "bg-slate-800" : "bg-gray-100"}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percent}%` } : { width: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className={`h-full rounded-full ${colorMap[color] || "bg-emerald-500"} relative`}
        >
          <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[10px] font-bold text-white">
            {percent}%
          </span>
        </motion.div>
      </div>
    </div>
  );
};

// Donut Chart Component
const DonutChart = ({ data, size = 200, isDark = false }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercent = 0;

  return (
    <div ref={ref} className="flex flex-col items-center">
      <svg width={size} height={size} viewBox="0 0 100 100" className="transform -rotate-90">
        {data.map((item, index) => {
          const percent = total > 0 ? item.value / total : 0;
          const offset = cumulativePercent * circumference;
          const length = percent * circumference;
          cumulativePercent += percent;

          return (
            <motion.circle
              key={index}
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke={item.color}
              strokeWidth="12"
              strokeDasharray={`${length} ${circumference - length}`}
              strokeDashoffset={-offset}
              initial={{ strokeDasharray: `0 ${circumference}` }}
              animate={isInView ? { strokeDasharray: `${length} ${circumference - length}` } : {}}
              transition={{ duration: 1, delay: index * 0.15, ease: "easeOut" }}
              className="drop-shadow-sm"
            />
          );
        })}
        <circle cx="50" cy="50" r={radius - 6} fill={isDark ? "#091122" : "#ffffff"} />
      </svg>
      <div className="flex flex-wrap justify-center gap-3 mt-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
            <span className={`text-xs ${isDark ? "text-slate-300" : "text-gray-600"}`}>
              {item.label}: <strong className={isDark ? "text-white" : "text-gray-900"}>{item.value}</strong> ({total > 0 ? Math.round((item.value / total) * 100) : 0}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Bar Chart Component (Always Displaying Numerical Values Clearly Above Each Bar)
const BarChart = ({ data, height = 240, isDark = false }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });
  const maxValue = Math.max(...data.map((d) => d.value), 1);

  return (
    <div ref={ref} className="flex items-end justify-around gap-3 pt-6 pb-2" style={{ height }}>
      {data.map((item, index) => {
        const barHeight = (item.value / maxValue) * 75; // Leave space at top for label
        return (
          <div key={index} className="flex flex-col items-center gap-1.5 flex-1 h-full justify-end">
            <span className={`text-[11px] font-black font-mono transition-opacity ${
              isDark ? "text-emerald-400" : "text-emerald-700"
            }`}>
              {item.value.toLocaleString("id-ID")}
            </span>

            <motion.div
              initial={{ height: 0 }}
              animate={isInView ? { height: `${barHeight}%` } : { height: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
              className="w-full rounded-t-lg relative shadow-md"
              style={{ backgroundColor: item.color || "#10b981" }}
            />

            <span className={`text-xs text-center font-bold mt-1 ${
              isDark ? "text-slate-300" : "text-gray-800"
            }`}>
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

const Statistik = () => {
  const { isDark } = useTheme();

  // Dynamic calculations derived directly from 105 wargaData records
  const totalWargaRecords = wargaData.length;
  const maleCount = wargaData.filter((w) => w.gender === "Laki-laki").length;
  const femaleCount = wargaData.filter((w) => w.gender === "Perempuan").length;

  const bpjsKisCount = wargaData.filter((w) => w.bpjs === "Aktif (KIS)").length;
  const bpjsMandiriCount = wargaData.filter((w) => w.bpjs === "Aktif (Mandiri)").length;
  const bpjsInactiveCount = wargaData.filter((w) => w.bpjs === "Tidak Aktif").length;

  // Exact RW distribution calculated from 105 records
  const rwDistributionDynamic = [
    { label: "RW 01 Krajan", value: wargaData.filter((w) => w.rw === "RW 01").length, color: "#a855f7" },
    { label: "RW 02 Karangsari", value: wargaData.filter((w) => w.rw === "RW 02").length, color: "#06b6d4" },
    { label: "RW 03 Cikaret", value: wargaData.filter((w) => w.rw === "RW 03").length, color: "#10b981" },
    { label: "RW 04 Pasirjaya", value: wargaData.filter((w) => w.rw === "RW 04").length, color: "#eab308" },
    { label: "RW 05 Sukamulya", value: wargaData.filter((w) => w.rw === "RW 05").length, color: "#f43f5e" },
  ];

  const demografiData = {
    totalPenduduk: 5840,
    kepalaKeluarga: 1860,
    luasWilayah: "4.52 km²",
    kepadatan: 1292,
  };

  // Explicit Population Growth Data for Last 5 Years (2020 - 2024)
  const pertambahan5Tahun = [
    { label: "Tahun 2020", value: 5120, color: "#94a3b8" },
    { label: "Tahun 2021", value: 5290, color: "#64748b" },
    { label: "Tahun 2022", value: 5480, color: "#38bdf8" },
    { label: "Tahun 2023", value: 5650, color: "#06b6d4" },
    { label: "Tahun 2024", value: 5840, color: "#10b981" },
  ];

  const pendidikanData = [
    { label: "SD / Sederajat", value: wargaData.filter((w) => w.pendidikan === "SD / Sederajat").length, color: "orange", icon: BookOpen },
    { label: "SMP / Sederajat", value: wargaData.filter((w) => w.pendidikan === "SMP / Sederajat").length, color: "amber", icon: BookOpen },
    { label: "SMA / Sederajat", value: wargaData.filter((w) => w.pendidikan === "SMA / Sederajat").length, color: "emerald", icon: BookOpen },
    { label: "Diploma (D1-D3)", value: wargaData.filter((w) => w.pendidikan === "Diploma (D1-D3)").length, color: "teal", icon: GraduationCap },
    { label: "Sarjana (S1)", value: wargaData.filter((w) => w.pendidikan === "Sarjana (S1)").length, color: "emerald", icon: GraduationCap },
    { label: "Pascasarjana (S2/S3)", value: wargaData.filter((w) => w.pendidikan === "Pascasarjana (S2/S3)").length, color: "purple", icon: Award },
  ];
  const totalPendidikan = pendidikanData.reduce((s, i) => s + i.value, 0);

  const pekerjaanData = [
    { label: "Petani / Buruh Tani", value: wargaData.filter((w) => w.pekerjaan === "Petani / Buruh Tani").length, color: "emerald", icon: Leaf },
    { label: "Pedagang & UMKM", value: wargaData.filter((w) => w.pekerjaan === "Pedagang & UMKM").length, color: "orange", icon: Store },
    { label: "Karyawan Swasta", value: wargaData.filter((w) => w.pekerjaan === "Karyawan Swasta").length, color: "cyan", icon: Briefcase },
    { label: "Wiraswasta / Jasa", value: wargaData.filter((w) => w.pekerjaan === "Wiraswasta / Jasa").length, color: "purple", icon: TrendingUp },
    { label: "PNS / TNI / Polri", value: wargaData.filter((w) => w.pekerjaan === "PNS / TNI / Polri").length, color: "emerald", icon: Building2 },
    { label: "Pelajar / Mahasiswa", value: wargaData.filter((w) => w.pekerjaan === "Pelajar / Mahasiswa").length, color: "teal", icon: GraduationCap },
    { label: "Ibu Rumah Tangga / Lainnya", value: wargaData.filter((w) => w.pekerjaan === "Ibu Rumah Tangga / Lainnya").length, color: "pink", icon: Heart },
  ];
  const totalPekerja = pekerjaanData.reduce((s, i) => s + i.value, 0);

  const statusSosialKesehatan = [
    { label: "Kepemilikan BPJS Kesehatan (KIS / Mandiri)", value: bpjsKisCount + bpjsMandiriCount, max: totalWargaRecords, color: "emerald", icon: Shield, unit: " Warga" },
    { label: "Penerima Bantuan Sosial (PKH / BPNT)", value: Math.round(totalWargaRecords * 0.24), max: totalWargaRecords, color: "amber", icon: Heart, unit: " Warga" },
    { label: "Akses Air Bersih & Sanitasi Layak", value: Math.round(totalWargaRecords * 0.96), max: totalWargaRecords, color: "cyan", icon: Activity, unit: " Warga" },
    { label: "Balita Terdata Imunisasi Lengkap", value: Math.round(totalWargaRecords * 0.12), max: Math.round(totalWargaRecords * 0.13), color: "emerald", icon: CheckCircle2, unit: " Balita" },
  ];

  const kelengkapanAdministrasi = [
    { label: "Kepemilikan e-KTP (Wajib KTP)", value: Math.round(totalWargaRecords * 0.984), max: totalWargaRecords, percent: "98.4%", color: "emerald" },
    { label: "Kepemilikan Kartu Keluarga (KK)", value: totalWargaRecords, max: totalWargaRecords, percent: "100%", color: "emerald" },
    { label: "Kepemilikan Akta Kelahiran", value: Math.round(totalWargaRecords * 0.967), max: totalWargaRecords, percent: "96.7%", color: "purple" },
    { label: "Kepemilikan Kartu Identitas Anak (KIA)", value: Math.round(totalWargaRecords * 0.923), max: totalWargaRecords, percent: "92.3%", color: "teal" },
  ];

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className={`py-16 md:py-24 min-h-screen transition-colors duration-500 ${
      isDark ? "bg-[#040812] text-white" : "bg-gray-50 text-gray-900"
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold mb-3 border bg-emerald-500/10 border-emerald-500/30 text-emerald-500">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "6s" }} />
            <span>Sistem Statistik Smart Village Terbaru</span>
          </div>

          <h1 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-3 ${isDark ? "text-white" : "text-gray-900"}`}>
            Statistik <span className="text-emerald-600">Demografi Desa</span>
          </h1>
          <p className={`text-sm md:text-base max-w-2xl mx-auto ${isDark ? "text-slate-400" : "text-gray-600"}`}>
            Grafik pertumbuhan 5 tahun, rasio gender, pendidikan, pekerjaan, status sosial & kelengkapan administrasi Desa Sukamanah.
          </p>
          
          <div className="w-20 h-1 bg-emerald-600 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* 1. RINGKASAN: TOTAL PENDUDUK, RASIO GENDER & KEPADATAN */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-10"
        >
          <div className={`rounded-2xl shadow-md p-5 md:p-6 text-center border transition-all duration-300 ${
            isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-gray-100 text-gray-900"
          }`}>
            <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-500/10 rounded-xl mb-3">
              <Users className="w-6 h-6 text-emerald-500" />
            </div>
            <div className="text-2xl md:text-3xl font-bold">
              <Counter value={demografiData.totalPenduduk} suffix="" />
            </div>
            <p className={`text-xs md:text-sm mt-1 ${isDark ? "text-slate-400" : "text-gray-600"}`}>Total Penduduk</p>
          </div>

          <div className={`rounded-2xl shadow-md p-5 md:p-6 text-center border transition-all duration-300 ${
            isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-gray-100 text-gray-900"
          }`}>
            <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-500/10 rounded-xl mb-3">
              <Home className="w-6 h-6 text-emerald-500" />
            </div>
            <div className="text-2xl md:text-3xl font-bold text-emerald-500">
              <Counter value={demografiData.kepalaKeluarga} suffix="" />
            </div>
            <p className={`text-xs md:text-sm mt-1 ${isDark ? "text-slate-400" : "text-gray-600"}`}>Kepala Keluarga (KK)</p>
          </div>

          <div className={`rounded-2xl shadow-md p-5 md:p-6 text-center border transition-all duration-300 ${
            isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-gray-100 text-gray-900"
          }`}>
            <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-500/10 rounded-xl mb-3">
              <MapPin className="w-6 h-6 text-orange-500" />
            </div>
            <div className="text-2xl md:text-3xl font-bold">
              {demografiData.luasWilayah}
            </div>
            <p className={`text-xs md:text-sm mt-1 ${isDark ? "text-slate-400" : "text-gray-600"}`}>Luas Wilayah Desa</p>
          </div>

          <div className={`rounded-2xl shadow-md p-5 md:p-6 text-center border transition-all duration-300 ${
            isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-gray-100 text-gray-900"
          }`}>
            <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-500/10 rounded-xl mb-3">
              <TrendingUp className="w-6 h-6 text-purple-500" />
            </div>
            <div className="text-2xl md:text-3xl font-bold">
              <Counter value={demografiData.kepadatan} suffix="" />
            </div>
            <p className={`text-xs md:text-sm mt-1 ${isDark ? "text-slate-400" : "text-gray-600"}`}>Kepadatan (/km²)</p>
          </div>
        </motion.div>

        {/* 2. PERTUMBUHAN 5 TAHUN TERAKHIR & RASIO GENDER */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`rounded-2xl shadow-md p-6 md:p-8 mb-8 border ${
            isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-gray-100 text-gray-900"
          }`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <Calendar className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold">Pertumbuhan Penduduk 5 Tahun Terakhir & Rasio Jenis Kelamin</h3>
              <p className={`text-sm ${isDark ? "text-slate-400" : "text-gray-500"}`}>
                Grafik populasi 2020 s/d 2024 ({maleCount} Pria vs {femaleCount} Perempuan dari 105 sampel)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className={`p-4 rounded-xl border ${isDark ? "bg-slate-950/60 border-slate-800" : "bg-gray-50/80 border-gray-200"}`}>
              <h4 className={`text-sm font-bold mb-2 flex items-center gap-2 ${isDark ? "text-slate-200" : "text-gray-800"}`}>
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                Grafik Pertumbuhan Penduduk (2020 - 2024)
              </h4>
              <BarChart data={pertambahan5Tahun} height={240} isDark={isDark} />
              <div className="mt-3 pt-3 border-t border-emerald-500/20 text-center">
                <span className="text-xs text-emerald-500 font-extrabold px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/30">
                  ▲ Rata-rata Laju Pertumbuhan: +2.3% per tahun (5.120 ➔ 5.840 Jiwa)
                </span>
              </div>
            </div>

            <div className={`p-4 rounded-xl border flex flex-col justify-between ${isDark ? "bg-slate-950/60 border-slate-800" : "bg-gray-50/80 border-gray-200"}`}>
              <h4 className={`text-sm font-bold mb-2 flex items-center gap-2 ${isDark ? "text-slate-200" : "text-gray-800"}`}>
                <PieChart className="w-4 h-4 text-emerald-500" />
                Rasio Jenis Kelamin (2.910 Pria / 2.930 Wanita)
              </h4>
              <DonutChart
                data={[
                  { label: "Pria", value: maleCount, color: "#10b981" },
                  { label: "Perempuan", value: femaleCount, color: "#ec4899" },
                ]}
                size={190}
                isDark={isDark}
              />
            </div>
          </div>
        </motion.div>

        {/* 3. TINGKAT PENDIDIKAN DAN MATA PENCAHARIAN */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`rounded-2xl shadow-md p-6 md:p-8 mb-8 border ${
            isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-gray-100 text-gray-900"
          }`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <GraduationCap className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold">Tingkat Pendidikan & Mata Pencaharian Utama</h3>
              <p className={`text-sm ${isDark ? "text-slate-400" : "text-gray-500"}`}>Profil kualitas SDM dan sektor pekerjaan warga desa</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h4 className={`text-sm font-semibold mb-4 flex items-center gap-2 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                <BookOpen className="w-4 h-4 text-emerald-500" />
                Tingkat Pendidikan
              </h4>
              {pendidikanData.map((item, index) => (
                <ProgressBar
                  key={index}
                  label={item.label}
                  value={item.value}
                  max={totalPendidikan}
                  color={item.color}
                  icon={item.icon}
                  isDark={isDark}
                />
              ))}
            </div>

            <div>
              <h4 className={`text-sm font-semibold mb-4 flex items-center gap-2 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                <Briefcase className="w-4 h-4 text-emerald-500" />
                Mata Pencaharian Utama
              </h4>
              {pekerjaanData.map((item, index) => (
                <ProgressBar
                  key={index}
                  label={item.label}
                  value={item.value}
                  max={totalPekerja}
                  color={item.color}
                  icon={item.icon}
                  isDark={isDark}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* 4. STATUS SOSIAL & KESEHATAN */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`rounded-2xl shadow-md p-6 md:p-8 mb-8 border ${
            isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-gray-100 text-gray-900"
          }`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-pink-500/10 rounded-lg">
              <Activity className="w-5 h-5 text-pink-500" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold">Status Sosial & Kesehatan Warga</h3>
              <p className={`text-sm ${isDark ? "text-slate-400" : "text-gray-500"}`}>
                Cakupan jaminan kesehatan ({bpjsKisCount} KIS, {bpjsMandiriCount} Mandiri, {bpjsInactiveCount} Non-Aktif)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              {statusSosialKesehatan.map((item, index) => (
                <ProgressBar
                  key={index}
                  label={item.label}
                  value={item.value}
                  max={item.max}
                  color={item.color}
                  icon={item.icon}
                  unit={item.unit}
                  isDark={isDark}
                />
              ))}
            </div>

            <div className="flex flex-col items-center justify-center">
              <h4 className={`text-sm font-semibold mb-4 flex items-center gap-2 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                <PieChart className="w-4 h-4 text-emerald-500" />
                Komposisi BPJS Kesehatan
              </h4>
              <DonutChart
                data={[
                  { label: "Aktif KIS", value: bpjsKisCount, color: "#10b981" },
                  { label: "Aktif Mandiri", value: bpjsMandiriCount, color: "#06b6d4" },
                  { label: "Tidak Aktif", value: bpjsInactiveCount, color: "#ef4444" },
                ]}
                size={180}
                isDark={isDark}
              />
            </div>
          </div>
        </motion.div>

        {/* 5. KELENGKAPAN ADMINISTRASI KEPENDUDUKAN */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`rounded-2xl shadow-md p-6 md:p-8 border ${
            isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-gray-100 text-gray-900"
          }`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <FileCheck className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold">Sebaran Wilayah RW & Kelengkapan Administrasi Kependudukan</h3>
              <p className={`text-sm ${isDark ? "text-slate-400" : "text-gray-500"}`}>Distribusi lokasi warga di RW 01 s/d RW 05 dan persentase dokumen</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-6">
            <div>
              <h4 className={`text-sm font-semibold mb-4 flex items-center gap-2 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                <MapPin className="w-4 h-4 text-purple-500" />
                Sebaran Warga Per RW
              </h4>
              {rwDistributionDynamic.map((item, index) => (
                <ProgressBar
                  key={index}
                  label={item.label}
                  value={item.value}
                  max={totalWargaRecords}
                  color={item.color.replace("#", "")}
                  icon={MapPin}
                  unit=" Warga"
                  isDark={isDark}
                />
              ))}
            </div>

            <div>
              <h4 className={`text-sm font-semibold mb-4 flex items-center gap-2 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                <FileCheck className="w-4 h-4 text-emerald-500" />
                Cakupan Administrasi Kependudukan
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {kelengkapanAdministrasi.map((item, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-xl border flex flex-col justify-between ${
                      isDark ? "bg-slate-950 border-slate-800" : "bg-gray-50 border-gray-100"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-semibold text-slate-400 truncate">{item.label}</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                    </div>
                    <div className="text-xl font-black text-emerald-500">{item.percent}</div>
                    <p className={`text-[10px] mt-0.5 ${isDark ? "text-slate-400" : "text-gray-500"}`}>
                      {item.value} / {item.max} Warga
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Statistik;
