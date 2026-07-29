import { useState } from "react";
import { umkmDataList } from "../../data/umkmData";
import { exportToCSV } from "../../utils/exportCsv";
import { Store, Plus, Download, Trash2, Edit, X, Check } from "lucide-react";

const AdminUmkm = () => {
  const [umkmList, setUmkmList] = useState(
    umkmDataList.map((u) => ({
      id: u.id,
      namaUsaha: u.name,
      pemilik: u.owner,
      kategori: u.category,
      omset: u.omset || "Rp 8 Jt/bln",
      status: u.status || "Disetujui",
      location: u.location,
      rw: u.rw,
    }))
  );
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const [formData, setFormData] = useState({
    namaUsaha: "",
    pemilik: "",
    kategori: "Kerajinan",
    omset: "Rp 5 Jt/bln",
    status: "Disetujui",
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
      namaUsaha: "",
      pemilik: "",
      kategori: "Kerajinan",
      omset: "Rp 5 Jt/bln",
      status: "Disetujui",
    });
    setShowModal(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setFormData({ ...item });
    setShowModal(true);
  };

  const handleApprove = (id) => {
    setUmkmList((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: "Disetujui" } : u))
    );
  };

  const handleDelete = (id) => {
    if (confirm("Apakah Anda yakin ingin menghapus data UMKM ini?")) {
      setUmkmList((prev) => prev.filter((u) => u.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      setUmkmList((prev) =>
        prev.map((u) => (u.id === editingItem.id ? { ...u, ...formData } : u))
      );
    } else {
      const newItem = {
        id: `UMK-0${umkmList.length + 1}`,
        ...formData,
      };
      setUmkmList((prev) => [newItem, ...prev]);
    }
    setShowModal(false);
  };

  const handleExportCSV = () => {
    const headers = [
      { key: "id", label: "ID UMKM" },
      { key: "namaUsaha", label: "Nama Usaha" },
      { key: "pemilik", label: "Pemilik Usaha" },
      { key: "kategori", label: "Kategori" },
      { key: "omset", label: "Omset" },
      { key: "status", label: "Status Validasi" },
    ];
    exportToCSV("data_umkm_desa_sukamanah", umkmList, headers);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 p-6 rounded-3xl border border-slate-800">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Store className="w-5 h-5 text-emerald-400" />
            <span>Manajemen UMKM (Validasi & Data Terpusat)</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Validasi pengajuan UMKM dari warga, kelola entitas produk lokal, dan ekspor data usaha.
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
            <span>Tambah UMKM Baru</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/60 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3.5">Nama Usaha</th>
                <th className="p-3.5">Pemilik</th>
                <th className="p-3.5">Kategori</th>
                <th className="p-3.5">Estimasi Omset</th>
                <th className="p-3.5">Status Validasi</th>
                <th className="p-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {umkmList.map((u) => (
                <tr key={u.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-3.5 font-bold text-white flex items-center gap-2">
                    <Store className="w-4 h-4 text-emerald-400" />
                    <span>{u.namaUsaha}</span>
                  </td>
                  <td className="p-3.5">{u.pemilik}</td>
                  <td className="p-3.5 text-slate-400">{u.kategori}</td>
                  <td className="p-3.5 font-mono text-emerald-400 font-bold">{u.omset}</td>
                  <td className="p-3.5">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        u.status === "Disetujui"
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="p-3.5 text-right space-x-1">
                    {u.status !== "Disetujui" && (
                      <button
                        onClick={() => handleApprove(u.id)}
                        className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[10px] font-bold"
                      >
                        Setujui Validasi
                      </button>
                    )}
                    <button
                      onClick={() => handleOpenEdit(u)}
                      className="p-1.5 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-lg border border-blue-500/30"
                      title="Edit UMKM"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(u.id)}
                      className="p-1.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg border border-red-500/30"
                      title="Hapus UMKM"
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
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 text-white space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-sm">
                {editingItem ? "Edit Data UMKM" : "Tambah Entitas UMKM Baru"}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Nama Usaha / Produk</label>
                <input
                  type="text"
                  value={formData.namaUsaha}
                  onChange={(e) => setFormData({ ...formData, namaUsaha: e.target.value })}
                  required
                  placeholder="Contoh: Kopi Arabika Sukamanah"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Nama Pemilik Usaha</label>
                <input
                  type="text"
                  value={formData.pemilik}
                  onChange={(e) => setFormData({ ...formData, pemilik: e.target.value })}
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Kategori Usaha</label>
                  <select
                    value={formData.kategori}
                    onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="Kerajinan">Kerajinan</option>
                    <option value="Minuman">Minuman</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Makanan">Makanan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Estimasi Omset</label>
                  <input
                    type="text"
                    value={formData.omset}
                    onChange={(e) => setFormData({ ...formData, omset: e.target.value })}
                    placeholder="Rp 10 Jt/bln"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Status Validasi Admin</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                >
                  <option value="Disetujui">Disetujui (Tampil di Katalog Publik)</option>
                  <option value="Menunggu Validasi">Menunggu Validasi</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2">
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
                  <span>Simpan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUmkm;
