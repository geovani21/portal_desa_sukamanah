import { useState, useEffect } from "react";
import { getInitialLaporanData } from "../../data/adminData";
import { exportToCSV } from "../../utils/exportCsv";
import { FileText, Download, MessageSquare, CheckCircle, Clock, X, Send, Search } from "lucide-react";

const AdminLaporan = () => {
  const [laporanList, setLaporanList] = useState(getInitialLaporanData());

  useEffect(() => {
    localStorage.setItem("sukamanah_laporan", JSON.stringify(laporanList));
  }, [laporanList]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("semua");
  const [selectedLaporan, setSelectedLaporan] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [newStatus, setNewStatus] = useState("Diproses");

  const handleOpenReply = (lap) => {
    setSelectedLaporan(lap);
    setReplyText(lap.tanggapan || "");
    setNewStatus(lap.status);
  };

  const handleSaveReply = (e) => {
    e.preventDefault();
    setLaporanList((prev) =>
      prev.map((lap) =>
        lap.id === selectedLaporan.id
          ? { ...lap, status: newStatus, tanggapan: replyText }
          : lap
      )
    );
    setSelectedLaporan(null);
  };

  const handleExportCSV = () => {
    const headers = [
      { key: "id", label: "ID Laporan" },
      { key: "tanggal", label: "Tanggal" },
      { key: "pelapor", label: "Pelapor" },
      { key: "nik", label: "NIK" },
      { key: "jenis", label: "Jenis Pengaduan" },
      { key: "isi", label: "Isi Pengaduan" },
      { key: "status", label: "Status" },
      { key: "tanggapan", label: "Tanggapan Admin" },
    ];
    exportToCSV("laporan_pengaduan_warga_sukamanah", laporanList, headers);
  };

  const filteredLaporan = laporanList.filter((lap) => {
    // 1. Status Filter
    if (statusFilter !== "semua" && lap.status !== statusFilter) return false;

    // 2. Search Query
    const query = search.toLowerCase();
    return (
      lap.pelapor.toLowerCase().includes(query) ||
      lap.nik.includes(query) ||
      lap.isi.toLowerCase().includes(query) ||
      lap.jenis.toLowerCase().includes(query) ||
      lap.id.toLowerCase().includes(query) ||
      (lap.tanggapan && lap.tanggapan.toLowerCase().includes(query))
    );
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 p-6 rounded-3xl border border-slate-800">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-400" />
            <span>Manajemen Laporan Pengaduan & Tanggapan Admin</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Fitur tanggapan balasan (admin reply) dan pembaruan status laporan (Baru, Diproses, Selesai).
          </p>
        </div>
        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-green-600/30 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export Laporan (CSV)</span>
        </button>
      </div>

      {/* Filter Tabs & Search Row */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          {["semua", "Baru", "Diproses", "Selesai"].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                statusFilter === st
                  ? "bg-amber-500/20 text-amber-400 border-amber-500/40"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {st === "semua" ? "Semua Status" : st}
            </button>
          ))}
        </div>
        
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari pelapor, NIK, isi, atau tanggapan..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* List / Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/60 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3.5">ID / Tanggal</th>
                <th className="p-3.5">Pelapor & NIK</th>
                <th className="p-3.5">Jenis Pengaduan</th>
                <th className="p-3.5">Isi Laporan</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Tanggapan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredLaporan.map((lap) => (
                <tr key={lap.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-3.5 font-mono text-slate-400">
                    <p className="font-bold text-white">{lap.id}</p>
                    <p className="text-[10px] text-slate-500">{lap.tanggal}</p>
                  </td>
                  <td className="p-3.5 font-bold text-white">
                    <p>{lap.pelapor}</p>
                    <p className="text-[10px] font-mono text-slate-400 font-normal">{lap.nik}</p>
                  </td>
                  <td className="p-3.5 text-amber-400 font-medium">{lap.jenis}</td>
                  <td className="p-3.5 max-w-xs truncate">{lap.isi}</td>
                  <td className="p-3.5">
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
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => handleOpenReply(lap)}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-lg border border-slate-700 flex items-center gap-1.5 ml-auto font-semibold text-[11px]"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                      <span>{lap.tanggapan ? "Ubah Tanggapan" : "Beri Balasan"}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Reply & Status Change */}
      {selectedLaporan && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 text-white space-y-4 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 shrink-0">
              <h3 className="font-bold text-sm flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-amber-400" />
                <span>Tanggapan Admin Laporan #{selectedLaporan.id}</span>
              </h3>
              <button onClick={() => setSelectedLaporan(null)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1 shrink-0">
              <p className="text-slate-400"><span className="font-bold text-white">Pelapor:</span> {selectedLaporan.pelapor}</p>
              <p className="text-slate-400"><span className="font-bold text-white">Isi:</span> {selectedLaporan.isi}</p>
            </div>

            <form onSubmit={handleSaveReply} className="space-y-3 text-xs flex-1 flex flex-col justify-between overflow-hidden">
              <div className="overflow-y-auto pr-1 space-y-3 flex-1 max-h-[50vh]">
              <div>
                <label className="block text-slate-400 mb-1">Status Laporan Terkini</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                >
                  <option value="Baru">Baru (Belum Ditindaklanjuti)</option>
                  <option value="Diproses">Diproses (Sedang Ditangani)</option>
                  <option value="Selesai">Selesai (Telah Ditindaklanjuti)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Tanggapan Balasan Admin (Admin Reply)</label>
                <textarea
                  rows={4}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  required
                  placeholder="Tuliskan pesan balasan resmi untuk pelapor..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-400 resize-none"
                />
              </div>

              </div>
              <div className="pt-2 flex justify-end gap-2 shrink-0 border-t border-slate-800/80 pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedLaporan(null)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl flex items-center gap-1.5"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Balasan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLaporan;
