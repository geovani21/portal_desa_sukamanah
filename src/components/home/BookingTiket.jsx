import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ticket, Calendar, Users, Calculator, CheckCircle2, QrCode, X, CreditCard } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const BookingTiket = () => {
  const { isDark } = useTheme();
  const [destination, setDestination] = useState("pegunungan");
  const [packageName, setPackageName] = useState("tiket-masuk");
  const [date, setDate] = useState("");
  const [visitors, setVisitors] = useState(1);
  const [showReceipt, setShowReceipt] = useState(false);
  const [bookingCode, setBookingCode] = useState("");

  const destPrices = {
    pegunungan: { name: "Wisata Alam Pegunungan", price: 15000 },
    agro: { name: "Wisata Agro & Kampung Flori", price: 20000 },
    sejarah: { name: "Wisata Alam Arca Domas Pangrango", price: 10000 },
    agribisnis: { name: "Potensi Agribisnis & Eduwisata", price: 12000 },
    "talaga-biru": { name: "Talaga Biru Sukamanah", price: 10000 },
    "curug-cilember": { name: "Curug Cilember", price: 15000 },
    "puncak-pinus": { name: "Puncak Pinus Megamendung", price: 15000 },
  };

  const packagePrices = {
    "tiket-masuk": { name: "Hanya Tiket Masuk", price: 0 },
    "camping-ceria": { name: "Paket Camping Ceria (Termasuk Tenda)", price: 120000 },
    "trekking-guide": { name: "Paket Trekking & Pemandu Lokal", price: 75000 },
  };

  const getTicketPrice = () => destPrices[destination]?.price || 0;
  const getPackagePrice = () => packagePrices[packageName]?.price || 0;
  const getTotalPrice = () => (getTicketPrice() + getPackagePrice()) * visitors;

  const handleBooking = (e) => {
    e.preventDefault();
    if (!date) {
      alert("Silakan pilih tanggal kunjungan Anda!");
      return;
    }
    // Generate mock booking code
    const rand = Math.floor(100000 + Math.random() * 900000);
    setBookingCode(`SUKA-TKT-${rand}`);
    setShowReceipt(true);
  };

  return (
    <section id="booking-tiket" className={`py-16 md:py-24 relative overflow-hidden transition-colors duration-500 ${
      isDark ? "bg-[#091122]/40 text-white border-t border-slate-900" : "bg-white text-gray-900 border-t border-slate-100"
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-stretch gap-12 max-w-6xl mx-auto">
          
          {/* Kiri: Deskripsi & Harga Paket */}
          <div className="flex-1 flex flex-col justify-between">
            <div className="space-y-6">
              <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold border ${
                isDark ? "bg-emerald-950/80 border-emerald-500/30 text-emerald-400" : "bg-emerald-50 border-emerald-200 text-emerald-700"
              }`}>
                <Ticket className="w-3.5 h-3.5" />
                <span>Fitur E-Tiket Resmi</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Pesan Tiket Masuk & <br />
                <span className="text-emerald-600">Paket Wisata Spesial</span>
              </h2>
              
              <p className={`text-sm leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                Hindari antrean panjang di loket fisik! Pesan tiket masuk dan paket aktivitas luar ruangan Anda secara digital. 
                Dapatkan kode booking unik dan tunjukkan QR Code di gerbang masuk wisata untuk check-in instan.
              </p>

              {/* Daftar Harga Card */}
              <div className={`p-6 rounded-2xl border ${
                isDark ? "bg-slate-950/80 border-slate-800" : "bg-slate-50 border-slate-200"
              }`}>
                <h3 className="text-base font-bold mb-4 flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-emerald-500" />
                  Rincian Tarif Wisata
                </h3>
                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between border-b pb-2 border-slate-800/10 dark:border-slate-100/10">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">Wisata Alam Pegunungan</span>
                    <span className="font-bold text-emerald-600">Rp 15.000 / orang</span>
                  </div>
                  <div className="flex justify-between border-b pb-2 border-slate-800/10 dark:border-slate-100/10">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">Wisata Agro & Kampung Flori</span>
                    <span className="font-bold text-emerald-600">Rp 20.000 / orang</span>
                  </div>
                  <div className="flex justify-between border-b pb-2 border-slate-800/10 dark:border-slate-100/10">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">Wisata Alam Arca Domas Pangrango</span>
                    <span className="font-bold text-emerald-600">Rp 10.000 / orang</span>
                  </div>
                  <div className="flex justify-between border-b pb-2 border-slate-800/10 dark:border-slate-100/10">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">Potensi Agribisnis & Eduwisata</span>
                    <span className="font-bold text-emerald-600">Rp 12.000 / orang</span>
                  </div>
                  <div className="flex justify-between border-b pb-2 border-slate-800/10 dark:border-slate-100/10">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">Talaga Biru Sukamanah</span>
                    <span className="font-bold text-emerald-600">Rp 10.000 / orang</span>
                  </div>
                  <div className="flex justify-between border-b pb-2 border-slate-800/10 dark:border-slate-100/10">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">Curug Cilember</span>
                    <span className="font-bold text-emerald-600">Rp 15.000 / orang</span>
                  </div>
                  <div className="flex justify-between border-b pb-2 border-slate-800/10 dark:border-slate-100/10">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">Puncak Pinus Megamendung</span>
                    <span className="font-bold text-emerald-600">Rp 15.000 / orang</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">Paket Camping (Alat + Lahan)</span>
                    <span className="font-bold text-cyan-600">+Rp 120.000 / orang</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">Pemandu Trekking Lokal</span>
                    <span className="font-bold text-cyan-600">+Rp 75.000 / orang</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4 text-xs font-semibold text-slate-400">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Pembatalan Gratis</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Instant Pass</span>
            </div>
          </div>

          {/* Kanan: Form Booking Widget */}
          <div className="flex-1">
            <form onSubmit={handleBooking} className={`p-6 sm:p-8 rounded-3xl border shadow-xl flex flex-col justify-between h-full ${
              isDark ? "bg-[#091122] border-slate-800 text-white" : "bg-white border-slate-200 text-slate-900"
            }`}>
              <div className="space-y-5">
                {/* Select Destination */}
                <div>
                  <label htmlFor="booking-destination-select" className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-400">
                    Pilih Destinasi Alam
                  </label>
                  <div className="relative">
                    <select
                      id="booking-destination-select"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border appearance-none font-semibold text-sm outline-none transition-colors ${
                        isDark ? "bg-slate-950 border-slate-800 text-white focus:border-emerald-500" : "bg-slate-50 border-slate-200 focus:border-emerald-600"
                      }`}
                    >
                      <option value="pegunungan">Wisata Alam Pegunungan</option>
                      <option value="agro">Wisata Agro & Kampung Flori</option>
                      <option value="sejarah">Wisata Alam Arca Domas Pangrango</option>
                      <option value="agribisnis">Potensi Agribisnis & Eduwisata</option>
                      <option value="talaga-biru">Talaga Biru Sukamanah</option>
                      <option value="curug-cilember">Curug Cilember</option>
                      <option value="puncak-pinus">Puncak Pinus Megamendung</option>
                    </select>
                  </div>
                </div>

                {/* Select Package */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-400">
                    Pilih Paket Kunjungan
                  </label>
                  <select
                    value={packageName}
                    onChange={(e) => setPackageName(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border appearance-none font-semibold text-sm outline-none transition-colors ${
                      isDark ? "bg-slate-950 border-slate-800 text-white focus:border-emerald-500" : "bg-slate-50 border-slate-200 focus:border-emerald-600"
                    }`}
                  >
                    <option value="tiket-masuk">Hanya Tiket Masuk</option>
                    <option value="camping-ceria">Paket Camping Ceria (+Rp 120.000 / org)</option>
                    <option value="trekking-guide">Paket Trekking & Pemandu Lokal (+Rp 75.000 / org)</option>
                  </select>
                </div>

                {/* Grid Date & Visitors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Date */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> Tanggal Kunjungan
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      className={`w-full px-4 py-3 rounded-xl border font-semibold text-sm outline-none transition-colors ${
                        isDark ? "bg-slate-950 border-slate-800 text-white focus:border-emerald-500" : "bg-slate-50 border-slate-200 focus:border-emerald-600"
                      }`}
                    />
                  </div>

                  {/* Visitor Count */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-400 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" /> Jumlah Pengunjung
                    </label>
                    <div className={`flex items-center rounded-xl border ${
                      isDark ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"
                    }`}>
                      <button
                        type="button"
                        disabled={visitors <= 1}
                        onClick={() => setVisitors(v => Math.max(1, v - 1))}
                        className="px-4 py-3 font-extrabold text-sm hover:text-emerald-500 transition-colors disabled:opacity-30 cursor-pointer"
                      >
                        -
                      </button>
                      <input
                        type="text"
                        readOnly
                        value={`${visitors} Orang`}
                        className="w-full text-center font-bold text-sm bg-transparent outline-none border-none"
                      />
                      <button
                        type="button"
                        onClick={() => setVisitors(v => v + 1)}
                        className="px-4 py-3 font-extrabold text-sm hover:text-emerald-500 transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Total Price Widget */}
              <div className="mt-8 pt-6 border-t border-slate-800/10 dark:border-slate-100/10 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Pembayaran</p>
                  <p className="text-2xl font-black text-emerald-600">
                    Rp {getTotalPrice().toLocaleString("id-ID")}
                  </p>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-lg hover:shadow-emerald-500/25 active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  Pesan Sekarang
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Booking Receipt Modal */}
      <AnimatePresence>
        {showReceipt && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowReceipt(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
            />

            {/* Modal Body (Premium Ticket Pass) */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className={`relative max-w-sm w-full rounded-3xl overflow-hidden border shadow-2xl z-10 flex flex-col ${
                isDark ? "bg-[#0b1329] border-slate-800 text-white" : "bg-white border-slate-200 text-slate-900"
              }`}
            >
              {/* Receipt Header */}
              <div className="p-6 bg-gradient-to-r from-emerald-600 to-teal-500 text-white relative text-center">
                <button
                  onClick={() => setShowReceipt(false)}
                  className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-3">
                  <Ticket className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-black tracking-tight">E-Tiket Resmi Sukamanah</h3>
                <p className="text-white/80 text-xs mt-1">Simpan QR Code untuk verifikasi di gerbang masuk</p>
              </div>

              {/* Receipt Details */}
              <div className="p-6 space-y-5 flex-1 overflow-y-auto">
                <div className="text-center space-y-1">
                  <p className="text-2xs font-bold uppercase tracking-widest text-slate-400">Kode Booking</p>
                  <p className="text-lg font-extrabold text-emerald-500 tracking-wider">{bookingCode}</p>
                </div>

                <div className="border-t border-dashed border-slate-800/10 dark:border-slate-100/10 pt-4 space-y-2.5 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Destinasi</span>
                    <span className="font-bold">{destPrices[destination]?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Paket Aktivitas</span>
                    <span className="font-bold">{packagePrices[packageName]?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Tanggal Kunjungan</span>
                    <span className="font-bold">{date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Jumlah Orang</span>
                    <span className="font-bold">{visitors} Orang</span>
                  </div>
                  <div className="flex justify-between pt-2.5 border-t border-slate-800/5 dark:border-slate-100/5">
                    <span className="text-slate-400 font-semibold">Total Bayar (Lunas)</span>
                    <span className="font-black text-base text-emerald-600">Rp {getTotalPrice().toLocaleString("id-ID")}</span>
                  </div>
                </div>

                {/* Mock QR Code representation */}
                <div className={`p-4 rounded-2xl border text-center flex flex-col items-center justify-center gap-2 ${
                  isDark ? "bg-slate-950 border-slate-850" : "bg-slate-50 border-slate-200"
                }`}>
                  <QrCode className="w-24 h-24 text-emerald-500" />
                  <p className="text-2xs font-bold text-slate-400 tracking-widest uppercase">Tunjukkan Saat Check-In</p>
                </div>
              </div>

              {/* Receipt Footer */}
              <div className="p-4 px-6 border-t border-slate-800/10 dark:border-slate-100/10 flex gap-3 shrink-0">
                <button
                  onClick={() => {
                    alert("Tiket berhasil diunduh ke perangkat Anda!");
                    setShowReceipt(false);
                  }}
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" /> Download Tiket
                </button>
                <button
                  onClick={() => setShowReceipt(false)}
                  className={`py-3 px-4 text-xs font-bold rounded-xl border cursor-pointer ${
                    isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-slate-50 border-slate-200 text-slate-700"
                  }`}
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default BookingTiket;
