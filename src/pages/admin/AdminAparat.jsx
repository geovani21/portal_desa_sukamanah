import { useState, useEffect } from "react";
import { getInitialAparatData } from "../../data/adminData";
import { Building2, Plus, Trash2, Edit, X, Check, Award, Search } from "lucide-react";

const AdminAparat = () => {
  const [aparatList, setAparatList] = useState(getInitialAparatData());

  useEffect(() => {
    localStorage.setItem("sukamanah_aparat", JSON.stringify(aparatList));
  }, [aparatList]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const [formData, setFormData] = useState({
    ranking: 1,
    nama: "",
    jabatan: "",
    telepon: "",
    status: "Aktif",
    foto: "",
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
      ranking: aparatList.length + 1,
      nama: "",
      jabatan: "",
      telepon: "",
      status: "Aktif",
      foto: "",
    });
    setShowModal(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setFormData({
      foto: "",
      ...item,
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (confirm("Apakah Anda yakin ingin menghapus data aparat ini?")) {
      setAparatList((prev) => prev.filter((a) => a.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      setAparatList((prev) =>
        prev.map((a) => (a.id === editingItem.id ? { ...a, ...formData } : a))
      );
    } else {
      const newItem = {
        id: `APR-0${aparatList.length + 1}`,
        ...formData,
        ranking: Number(formData.ranking) || 1,
      };
      setAparatList((prev) => [...prev, newItem].sort((a, b) => a.ranking - b.ranking));
    }
    setShowModal(false);
  };

  const filteredAparat = aparatList.filter((a) => {
    const query = search.toLowerCase();
    return (
      a.nama.toLowerCase().includes(query) ||
      a.jabatan.toLowerCase().includes(query) ||
      (a.telepon && a.telepon.includes(query))
    );
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 p-6 rounded-3xl border border-slate-800">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-400" />
            <span>Manajemen Pemerintahan (Aparat CRUD & Ranking)</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Pengaturan struktur hierarki, ranking jabatan, dan pejabat resmi Desa Sukamanah.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Aparat Baru</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari berdasarkan nama, jabatan, atau nomor telepon..."
          className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
        />
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/60 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3.5">Ranking</th>
                <th className="p-3.5">Nama Pejabat</th>
                <th className="p-3.5">Jabatan Official</th>
                <th className="p-3.5">Telepon</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredAparat
                .sort((a, b) => a.ranking - b.ranking)
                .map((a) => (
                   <tr key={a.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3.5 font-bold">
                      <span className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 inline-flex items-center justify-center text-[10px] text-emerald-400 font-mono">
                        #{a.ranking}
                      </span>
                    </td>
                    <td className="p-3.5 font-bold text-white flex items-center gap-2">
                      <Award className="w-4 h-4 text-amber-400" />
                      <span>{a.nama}</span>
                    </td>
                    <td className="p-3.5 text-emerald-400 font-medium">{a.jabatan}</td>
                    <td className="p-3.5 font-mono text-slate-400">{a.telepon}</td>
                    <td className="p-3.5">
                      <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-bold border border-emerald-500/30 text-[10px]">
                        {a.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-right space-x-1">
                      <button
                        onClick={() => handleOpenEdit(a)}
                        className="p-1.5 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 rounded-lg border border-emerald-500/30"
                        title="Edit Pejabat"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(a.id)}
                        className="p-1.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg border border-red-500/30"
                        title="Hapus Pejabat"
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
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 text-white space-y-4 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 shrink-0">
              <h3 className="font-bold text-sm">
                {editingItem ? "Edit Data Aparat" : "Tambah Aparat Baru"}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs flex-1 flex flex-col justify-between overflow-hidden">
              <div className="overflow-y-auto pr-1 space-y-3 flex-1 max-h-[60vh]">
              <div>
                <label className="block text-slate-400 mb-1">Ranking Hierarki (1-10)</label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={formData.ranking}
                  onChange={(e) => setFormData({ ...formData, ranking: e.target.value })}
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Nama Pejabat</label>
                <input
                  type="text"
                  value={formData.nama}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Nama Jabatan Official</label>
                <input
                  type="text"
                  value={formData.jabatan}
                  onChange={(e) => setFormData({ ...formData, jabatan: e.target.value })}
                  required
                  placeholder="Contoh: Kepala Desa / Kaur Keuangan"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">No. Telepon Official</label>
                <input
                  type="text"
                  value={formData.telepon}
                  onChange={(e) => setFormData({ ...formData, telepon: e.target.value })}
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">URL Foto Pejabat</label>
                <input
                  type="text"
                  value={formData.foto}
                  onChange={(e) => setFormData({ ...formData, foto: e.target.value })}
                  placeholder="Contoh: https://example.com/foto.jpg"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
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
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-600/20"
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

export default AdminAparat;
