import { useState, useEffect } from "react";
import { getInitialUmkmData } from "../../data/umkmData";
import { exportToCSV } from "../../utils/exportCsv";
import { Store, Plus, Download, Trash2, Edit, X, Check, Eye, User, Search } from "lucide-react";

const formatWhatsApp = (num) => {
  if (!num) return "";
  if (num.startsWith("http://") || num.startsWith("https://")) return num;
  let clean = num.replace(/\D/g, "");
  if (clean.startsWith("0")) {
    clean = "62" + clean.substring(1);
  } else if (clean.startsWith("8")) {
    clean = "62" + clean;
  }
  return `https://wa.me/${clean}`;
};

const AdminUmkm = () => {
  const [umkmList, setUmkmList] = useState(getInitialUmkmData());
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewItem, setPreviewItem] = useState(null);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  // Sync to localStorage whenever umkmList changes
  useEffect(() => {
    localStorage.setItem("umkmData", JSON.stringify(umkmList));
  }, [umkmList]);

  const [formData, setFormData] = useState({
    name: "",
    owner: "",
    category: "Kerajinan",
    omset: "Rp 5 Jt/bln",
    status: "Disetujui",
    description: "",
    location: "",
    rw: "RW 01 Krajan",
    whatsapp: "",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop"
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
      name: "",
      owner: "",
      category: "Kerajinan",
      omset: "Rp 5 Jt/bln",
      status: "Disetujui",
      description: "",
      location: "",
      rw: "RW 01 Krajan",
      whatsapp: "",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop"
    });
    setShowModal(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setFormData({ ...item });
    setShowModal(true);
  };

  const handleOpenPreview = (item) => {
    setPreviewItem(item);
    setShowPreviewModal(true);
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
    const dataToSave = {
      ...formData,
      whatsapp: formatWhatsApp(formData.whatsapp)
    };

    if (editingItem) {
      setUmkmList((prev) =>
        prev.map((u) => (u.id === editingItem.id ? { ...u, ...dataToSave } : u))
      );
    } else {
      const newItem = {
        id: `UMK-0${umkmList.length + 1}-${Date.now()}`,
        ...dataToSave,
      };
      setUmkmList((prev) => [newItem, ...prev]);
    }
    setShowModal(false);
  };

  const handleExportCSV = () => {
    const headers = [
      { key: "id", label: "ID UMKM" },
      { key: "name", label: "Nama Usaha" },
      { key: "owner", label: "Pemilik Usaha" },
      { key: "category", label: "Kategori" },
      { key: "omset", label: "Omset" },
      { key: "status", label: "Status Validasi" },
    ];
    exportToCSV("data_umkm_desa_sukamanah", umkmList, headers);
  };

  const categories = ["Semua", "Makanan", "Minuman", "Fashion", "Kerajinan"];

  const filteredUmkm = umkmList.filter((item) => {
    // 1. Category Filter
    if (selectedCategory !== "Semua" && item.category !== selectedCategory) return false;

    // 2. Search Query
    const query = search.toLowerCase();
    return (
      item.name.toLowerCase().includes(query) ||
      item.owner.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.rw.toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 p-6 rounded-3xl border border-slate-800">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Store className="w-5 h-5 text-emerald-400" />
            <span>Manajemen UMKM & Produk Lokal</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Validasi pengajuan UMKM dari warga, kelola katalog produk lokal, dan ekspor database usaha Desa Sukamanah.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-slate-700 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-green-600/30 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah UMKM Baru</span>
          </button>
        </div>
      </div>

      {/* Category Tabs & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 justify-between bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                selectedCategory === cat
                  ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40 font-bold"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama UMKM, pemilik, wilayah..."
            className="w-full bg-slate-950 border border-slate-805 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Grid List UMKM */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredUmkm.length > 0 ? (
          filteredUmkm.map((item) => (
          <div
            key={item.id}
            className="bg-slate-900 border border-slate-800/80 rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=500&fit=crop";
                  }}
                />
                <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-slate-800">
                  {item.category}
                </span>
                <span
                  className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                    item.status === "Disetujui"
                      ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                      : "bg-amber-500/20 text-amber-400 border-amber-500/30"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <div className="p-5 space-y-3 text-xs">
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-slate-500" />
                    {item.owner}
                  </span>
                  <span className="font-mono text-emerald-400 font-bold bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10">
                    {item.omset}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-white line-clamp-2 leading-snug">{item.name}</h3>
                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">{item.description}</p>
                <div className="text-[10px] text-slate-500 flex items-center gap-2 mt-2 pt-2 border-t border-slate-800/40">
                  <span>📍 {item.location} ({item.rw})</span>
                </div>
              </div>
            </div>

            <div className="p-5 pt-0 flex gap-2">
              {item.status !== "Disetujui" ? (
                <button
                  onClick={() => handleApprove(item.id)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-lg shadow-emerald-600/10"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Setujui</span>
                </button>
              ) : (
                <button
                  onClick={() => handleOpenPreview(item)}
                  className="flex-1 flex items-center justify-center gap-1 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-semibold rounded-xl transition-all cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Pratinjau</span>
                </button>
              )}
              <button
                onClick={() => handleOpenEdit(item)}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-yellow-400 rounded-xl transition-all cursor-pointer"
                title="Edit UMKM"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="p-2 bg-slate-855 hover:bg-red-950/40 text-red-400 hover:text-red-300 rounded-xl border border-slate-800 hover:border-red-900/40 transition-all cursor-pointer"
                title="Hapus UMKM"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))
      ) : (
        <div className="col-span-full py-12 text-center bg-slate-900 border border-slate-800 rounded-2xl text-slate-500 text-xs font-semibold">
          Tidak ada data UMKM yang cocok dengan kriteria pencarian.
        </div>
      )}
    </div>

      {/* MODAL: Tambah/Edit UMKM */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 text-white space-y-4 my-auto relative animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <h3 className="font-bold text-sm">
                {editingItem ? "Edit Data UMKM" : "Tambah Entitas UMKM Baru"}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs flex-1 flex flex-col justify-between overflow-hidden">
              <div className="overflow-y-auto pr-1 space-y-4 flex-1 max-h-[60vh]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div>
                    <label className="block text-slate-400 mb-1">Nama Usaha / Produk</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      placeholder="Contoh: Kopi Arabika Sukamanah"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-green-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Nama Pemilik Usaha</label>
                    <input
                      type="text"
                      value={formData.owner}
                      onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                      required
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-green-600 focus:outline-none"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-400 mb-1">Kategori Usaha</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-green-600 focus:outline-none"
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
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-green-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Status Validasi Admin</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-green-600 focus:outline-none"
                    >
                      <option value="Disetujui">Disetujui (Tampil di Katalog Publik)</option>
                      <option value="Menunggu Validasi">Menunggu Validasi</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-slate-400 mb-1">No. WhatsApp</label>
                    <input
                      type="text"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      required
                      placeholder="08123456789"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-green-600 focus:outline-none"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="col-span-2">
                      <label className="block text-slate-400 mb-1">Foto Produk (File Upload)</label>
                      <div className="flex items-center gap-3">
                        {formData.image && (
                          <img
                            src={formData.image}
                            alt="Pratinjau"
                            className="w-14 h-14 rounded-xl object-cover border border-slate-800 flex-shrink-0"
                            onError={(e) => {
                              e.target.src = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&h=100&fit=crop";
                            }}
                          />
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                setFormData((prev) => ({ ...prev, image: reader.result }));
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                          className="w-full text-xs text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-white file:cursor-pointer hover:file:bg-slate-700 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-5 gap-3">
                    <div className="col-span-3">
                      <label className="block text-slate-400 mb-1">Alamat / Lokasi</label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="Dusun 1, RT 01/RW 01"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-green-600 focus:outline-none"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-slate-400 mb-1">RW / Wilayah</label>
                      <input
                        type="text"
                        value={formData.rw}
                        onChange={(e) => setFormData({ ...formData, rw: e.target.value })}
                        placeholder="RW 01 Krajan"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-green-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Deskripsi Produk</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      required
                      rows={3}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-green-600 focus:outline-none"
                      placeholder="Tulis deskripsi produk UMKM..."
                    />
                  </div>
                </div>
              </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex justify-end gap-2 mt-4 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-300 rounded-xl font-medium cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Simpan Data</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Pratinjau UMKM */}
      {showPreviewModal && previewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl text-white animate-in zoom-in-95 duration-200">
            <div className="relative h-48 w-full overflow-hidden bg-slate-950">
              <img
                src={previewItem.image}
                alt={previewItem.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=500&fit=crop";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
              <button
                onClick={() => setShowPreviewModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 flex items-center justify-center border border-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-6 space-y-4 text-xs">
              <div>
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-emerald-500/30 uppercase tracking-wider">
                  {previewItem.category}
                </span>
                <h3 className="text-lg font-black mt-2 text-white">{previewItem.name}</h3>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-slate-950/40 p-4 rounded-2xl border border-slate-800/60">
                <div>
                  <span className="text-slate-400 block mb-0.5">Pemilik Usaha</span>
                  <span className="font-bold text-white text-xs">{previewItem.owner}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Estimasi Omset</span>
                  <span className="font-bold text-emerald-400 text-xs font-mono">{previewItem.omset}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Lokasi / Alamat</span>
                  <span className="font-bold text-white text-xs">{previewItem.location} ({previewItem.rw})</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Status Validasi</span>
                  <span className="font-bold text-amber-400 text-xs">{previewItem.status}</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-slate-400 font-bold">Deskripsi Usaha / Produk:</span>
                <p className="text-slate-350 leading-relaxed text-xs">{previewItem.description}</p>
              </div>

              {previewItem.whatsapp && (
                <div className="pt-2">
                  <a
                    href={previewItem.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl transition-colors cursor-pointer text-center"
                  >
                    <span>Hubungi via WhatsApp</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUmkm;
