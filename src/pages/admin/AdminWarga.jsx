import { useState, useEffect } from "react";
import { getInitialWargaData } from "../../data/adminData";
import { exportToCSV } from "../../utils/exportCsv";
import { Users, Plus, Search, Trash2, Edit, Download, X, Check } from "lucide-react";

const AdminWarga = () => {
  const [wargaList, setWargaList] = useState(getInitialWargaData());

  useEffect(() => {
    localStorage.setItem("sukamanah_warga", JSON.stringify(wargaList));
  }, [wargaList]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingWarga, setEditingWarga] = useState(null);

  const [formData, setFormData] = useState({
    nik: "",
    nama: "",
    gender: "Laki-laki",
    rt: "01",
    rw: "RW 01",
    usia: "",
    bpjs: "Aktif (KIS)",
    kk: "",
  });

  const handleOpenAdd = () => {
    setEditingWarga(null);
    setFormData({
      nik: "",
      nama: "",
      gender: "Laki-laki",
      rt: "01",
      rw: "RW 01",
      usia: "",
      bpjs: "Aktif (KIS)",
      kk: "",
    });
    setShowModal(true);
  };

  const handleOpenEdit = (w) => {
    setEditingWarga(w);
    setFormData({ ...w });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (confirm("Apakah Anda yakin ingin menghapus data warga ini?")) {
      setWargaList((prev) => prev.filter((w) => w.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingWarga) {
      setWargaList((prev) =>
        prev.map((w) => (w.id === editingWarga.id ? { ...w, ...formData } : w))
      );
    } else {
      const newWarga = {
        id: `W-00${wargaList.length + 1}`,
        ...formData,
        usia: Number(formData.usia) || 30,
      };
      setWargaList((prev) => [newWarga, ...prev]);
    }
    setShowModal(false);
  };

  const handleExportCSV = () => {
    const headers = [
      { key: "nik", label: "NIK" },
      { key: "nama", label: "Nama Warga" },
      { key: "gender", label: "Jenis Kelamin" },
      { key: "rw", label: "Wilayah RW" },
      { key: "rt", label: "RT" },
      { key: "usia", label: "Usia" },
      { key: "bpjs", label: "Status BPJS" },
      { key: "kk", label: "Nomor KK" },
    ];
    exportToCSV("data_kependudukan_warga_sukamanah", wargaList, headers);
  };

  const filteredWarga = wargaList.filter((w) => {
    const query = search.toLowerCase();
    return (
      w.nama.toLowerCase().includes(query) ||
      w.nik.includes(query) ||
      w.rw.toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 p-6 rounded-3xl border border-slate-800">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-400" />
            <span>Manajemen Kependudukan (Warga CRUD)</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Kelola data KTP, KK, usia, dan status BPJS seluruh warga Desa Sukamanah.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-slate-700 transition-colors"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-green-600/30 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Warga Baru</span>
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari berdasarkan nama, NIK, atau RW..."
          className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-green-500"
        />
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/60 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3.5">NIK</th>
                <th className="p-3.5">Nama Warga</th>
                <th className="p-3.5">Gender</th>
                <th className="p-3.5">Wilayah</th>
                <th className="p-3.5">Usia</th>
                <th className="p-3.5">BPJS</th>
                <th className="p-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredWarga.map((w) => (
                <tr key={w.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-3.5 font-mono text-slate-400">{w.nik}</td>
                  <td className="p-3.5 font-bold text-white">{w.nama}</td>
                  <td className="p-3.5">{w.gender}</td>
                  <td className="p-3.5">{w.rw} / RT {w.rt}</td>
                  <td className="p-3.5">{w.usia} thn</td>
                  <td className="p-3.5">
                    <span className="bg-slate-800 text-emerald-400 px-2 py-0.5 rounded font-medium border border-slate-700 text-[10px]">
                      {w.bpjs}
                    </span>
                  </td>
                  <td className="p-3.5 text-right space-x-1">
                    <button
                      onClick={() => handleOpenEdit(w)}
                      className="p-1.5 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-lg border border-blue-500/30"
                      title="Edit Warga"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(w.id)}
                      className="p-1.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg border border-red-500/30"
                      title="Hapus Warga"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Add / Edit */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 text-white space-y-4 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 shrink-0">
              <h3 className="font-bold text-sm">
                {editingWarga ? "Edit Data Warga" : "Tambah Warga Baru"}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs flex-1 flex flex-col justify-between overflow-hidden">
              <div className="overflow-y-auto pr-1 space-y-3 flex-1 max-h-[60vh]">
              <div>
                <label className="block text-slate-400 mb-1">NIK (16 Digit)</label>
                <input
                  type="text"
                  maxLength={16}
                  value={formData.nik}
                  onChange={(e) => setFormData({ ...formData, nik: e.target.value })}
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={formData.nama}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Jenis Kelamin</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Wilayah RW</label>
                  <select
                    value={formData.rw}
                    onChange={(e) => setFormData({ ...formData, rw: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="RW 01">RW 01 Krajan</option>
                    <option value="RW 02">RW 02 Karangsari</option>
                    <option value="RW 03">RW 03 Cikaret</option>
                    <option value="RW 04">RW 04 Pasirjaya</option>
                    <option value="RW 05">RW 05 Sukamulya</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Usia (Tahun)</label>
                  <input
                    type="number"
                    value={formData.usia}
                    onChange={(e) => setFormData({ ...formData, usia: e.target.value })}
                    required
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Status BPJS</label>
                  <select
                    value={formData.bpjs}
                    onChange={(e) => setFormData({ ...formData, bpjs: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="Aktif (KIS)">Aktif (KIS)</option>
                    <option value="Aktif (Mandiri)">Aktif (Mandiri)</option>
                    <option value="Tidak Aktif">Tidak Aktif</option>
                  </select>
                </div>
              </div>

              </div>
              <div className="pt-2 flex justify-end gap-2 shrink-0 border-t border-slate-800/80 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white font-bold rounded-xl flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>Simpan Data</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminWarga;
