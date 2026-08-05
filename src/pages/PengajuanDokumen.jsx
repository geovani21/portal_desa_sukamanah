import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  User,
  Mail,
  Phone,
  Send,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Paperclip
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const jenisLayanan = [
  { value: "Pengaduan Fasilitas", label: "Pengaduan Fasilitas Publik / Infrastruktur" },
  { value: "Pengaduan Keamanan", label: "Pengaduan Keamanan & Ketertiban Lingkungan" },
  { value: "SKTM", label: "Surat Keterangan Tidak Mampu (SKTM)" },
  { value: "SKU", label: "Surat Keterangan Usaha (SKU)" },
  { value: "Domisili", label: "Surat Keterangan Domisili" },
  { value: "Pengantar KK/KTP", label: "Surat Pengantar KK / KTP" },
  { value: "Aspirasi", label: "Aspirasi & Saran Warga" },
  { value: "Lainnya", label: "Pengaduan / Layanan Lainnya" },
];

const PengajuanDokumen = () => {
  const { isDark } = useTheme();

  const [formData, setFormData] = useState({
    nama: "",
    nik: "",
    telepon: "",
    email: "",
    alamat: "",
    jenis: "",
    isiLaporan: "",
    lampiran: null,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({ ...prev, lampiran: e.target.files[0] }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.nama.trim()) newErrors.nama = "Nama lengkap wajib diisi";
    if (!formData.nik.trim() || formData.nik.length < 16) newErrors.nik = "NIK harus 16 digit";
    if (!formData.telepon.trim()) newErrors.telepon = "Nomor telepon / WA wajib diisi";
    if (!formData.jenis) newErrors.jenis = "Pilih jenis pengaduan / layanan";
    if (!formData.isiLaporan.trim()) newErrors.isiLaporan = "Isi pengaduan / keperluan wajib diisi";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSuccess(true);
      setFormData({
        nama: "",
        nik: "",
        telepon: "",
        email: "",
        alamat: "",
        jenis: "",
        isiLaporan: "",
        lampiran: null,
      });
    } catch (err) {
      setSubmitError("Gagal mengirim pengaduan. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <section className={`min-h-screen flex items-center justify-center py-20 px-4 transition-colors duration-500 ${
        isDark ? "bg-[#040812] text-white" : "bg-gray-50 text-gray-900"
      }`}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`rounded-2xl shadow-xl p-8 md:p-10 max-w-md w-full text-center border transition-all ${
            isDark
              ? "bg-slate-900 border-slate-800 text-white"
              : "bg-white border-gray-100 text-gray-900"
          }`}
        >
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Pengaduan Terkirim!</h2>
          <p className={`text-sm mb-6 ${isDark ? "text-slate-400" : "text-gray-600"}`}>
            Laporan/pengaduan Anda telah kami terima dan akan segera ditindaklanjuti oleh pihak Desa Sukamanah.
          </p>
          <div className={`rounded-xl p-4 mb-6 border ${
            isDark ? "bg-slate-950 border-slate-800" : "bg-gray-50 border-gray-100"
          }`}>
            <p className="text-xs text-gray-500 mb-1">Nomor Registrasi Laporan:</p>
            <p className="text-base font-bold text-emerald-500 font-mono">
              PGD-SUK-{String(Math.floor(Math.random() * 89999 + 10000))}
            </p>
          </div>
          <button
            onClick={() => setIsSuccess(false)}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl transition-colors shadow-md text-sm"
          >
            Kirim Pengaduan Lainnya
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section className={`py-16 md:py-24 min-h-screen transition-colors duration-500 ${
      isDark ? "bg-[#040812] text-white" : "bg-gray-50 text-gray-900"
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        {/* Header Minimalis */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-8"
        >
          <h1 className="text-2xl md:text-3xl font-extrabold mb-2">
            Form <span className="text-emerald-600">Pengaduan Warga</span>
          </h1>
          <p className={`text-sm max-w-lg mx-auto ${isDark ? "text-slate-400" : "text-gray-500"}`}>
            Sampaikan pengaduan, permohonan layanan, atau aspirasi Anda secara langsung ke Pemerintah Desa Sukamanah.
          </p>
        </motion.div>

        {/* Clean Single Card Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`rounded-2xl shadow-xl border overflow-hidden transition-all ${
            isDark
              ? "bg-slate-900 border-slate-800 text-white"
              : "bg-white border-gray-100 text-gray-900"
          }`}
        >
          {/* Top Form Banner Header */}
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <FileText className="w-5 h-5" />
              <h2 className="font-bold text-base md:text-lg">Formulir Pengaduan & Layanan</h2>
            </div>
            <span className="text-xs bg-white/20 px-2.5 py-1 rounded-full font-medium">Desa Sukamanah</span>
          </div>

          {/* Main Form Body */}
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
            {/* Error Message */}
            {(submitError || Object.keys(errors).length > 0) && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3.5 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-700 text-xs font-semibold">
                    {submitError || "Harap lengkapi semua bidang wajib di bawah ini."}
                  </p>
                </div>
              </div>
            )}

            {/* Input Grid: Nama & NIK */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    name="nama"
                    value={formData.nama}
                    onChange={handleChange}
                    placeholder="Masukkan nama lengkap"
                    className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border transition-all ${
                      isDark
                        ? "bg-slate-950 border-slate-800 text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500"
                        : "bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-emerald-500"
                    }`}
                  />
                </div>
                {errors.nama && <p className="text-red-500 text-[11px] mt-1">{errors.nama}</p>}
              </div>

              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                  NIK (16 Digit) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="nik"
                  value={formData.nik}
                  onChange={handleChange}
                  maxLength={16}
                  placeholder="3201xxxxxxxxxxxx"
                  className={`w-full px-4 py-2.5 text-sm rounded-xl border transition-all ${
                    isDark
                      ? "bg-slate-950 border-slate-800 text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500"
                      : "bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-emerald-500"
                  }`}
                />
                {errors.nik && <p className="text-red-500 text-[11px] mt-1">{errors.nik}</p>}
              </div>
            </div>

            {/* Input Grid: Telepon & Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                  No. Telepon / WhatsApp <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="tel"
                    name="telepon"
                    value={formData.telepon}
                    onChange={handleChange}
                    placeholder="0812xxxxxxxx"
                    className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border transition-all ${
                      isDark
                        ? "bg-slate-950 border-slate-800 text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500"
                        : "bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-emerald-500"
                    }`}
                  />
                </div>
                {errors.telepon && <p className="text-red-500 text-[11px] mt-1">{errors.telepon}</p>}
              </div>

              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                  Email (Opsional)
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="email@contoh.com"
                    className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border transition-all ${
                      isDark
                        ? "bg-slate-950 border-slate-800 text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500"
                        : "bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-emerald-500"
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Jenis Pengaduan / Layanan */}
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                Jenis Pengaduan / Layanan <span className="text-red-500">*</span>
              </label>
              <select
                name="jenis"
                value={formData.jenis}
                onChange={handleChange}
                className={`w-full px-4 py-2.5 text-sm rounded-xl border transition-all ${
                  isDark
                    ? "bg-slate-950 border-slate-800 text-white focus:ring-2 focus:ring-emerald-500"
                    : "bg-white border-gray-200 text-gray-900 focus:ring-2 focus:ring-emerald-500"
                }`}
              >
                <option value="">-- Pilih Jenis Pengaduan / Layanan --</option>
                {jenisLayanan.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
              {errors.jenis && <p className="text-red-500 text-[11px] mt-1">{errors.jenis}</p>}
            </div>

            {/* Isi Laporan / Pengaduan */}
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                Isi Laporan / Pengaduan <span className="text-red-500">*</span>
              </label>
              <textarea
                name="isiLaporan"
                value={formData.isiLaporan}
                onChange={handleChange}
                rows={4}
                placeholder="Tuliskan isi pengaduan, lokasi kejadian, atau rincian permohonan Anda secara lengkap..."
                className={`w-full px-4 py-2.5 text-sm rounded-xl border transition-all resize-none ${
                  isDark
                    ? "bg-slate-950 border-slate-800 text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500"
                    : "bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-emerald-500"
                }`}
              />
              {errors.isiLaporan && <p className="text-red-500 text-[11px] mt-1">{errors.isiLaporan}</p>}
            </div>

            {/* Lampiran Foto / Berkas */}
            <div>
              <label className={`block text-xs font-semibold mb-1.5 flex items-center gap-1.5 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                <Paperclip className="w-3.5 h-3.5 text-gray-400" />
                Lampiran Foto / Dokumen Pendukung (Opsional)
              </label>
              <input
                type="file"
                onChange={handleFileChange}
                accept="image/*,.pdf,.doc,.docx"
                className={`w-full text-xs transition-all file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold cursor-pointer ${
                  isDark
                    ? "text-slate-400 file:bg-slate-800 file:text-emerald-400 hover:file:bg-slate-700"
                    : "text-gray-500 file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                }`}
              />
            </div>

            {/* Submit Button */}
            <div className="pt-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm rounded-xl transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Mengirim Pengaduan...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Kirim Pengaduan
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default PengajuanDokumen;
