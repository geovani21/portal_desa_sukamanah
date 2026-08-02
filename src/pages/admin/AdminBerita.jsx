import { useState, useEffect } from "react";
import { getInitialBeritaData } from "../../data/beritaData";
import { Newspaper, Plus, Trash2, Edit, X, Eye, Calendar, User, Search } from "lucide-react";

const AdminBerita = () => {
  const [beritaList, setBeritaList] = useState(getInitialBeritaData());
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewItem, setPreviewItem] = useState(null);

  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("sukamanah_berita", JSON.stringify(beritaList));
  }, [beritaList]);

  const [formData, setFormData] = useState({
    title: "",
    summary: "",
    content: "",
    category: "Pembangunan",
    image: "",
    author: "Admin Desa Sukamanah",
    date: "",
  });

  const categories = ["Pembangunan", "UMKM", "Sosial", "Kesehatan", "Budaya", "Pengumuman"];

  const handleOpenAdd = () => {
    setEditingItem(null);
    const today = new Date();
    const formattedDate = today.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    setFormData({
      title: "",
      summary: "",
      content: "",
      category: "Pembangunan",
      image: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?w=800&h=500&fit=crop",
      author: "Admin Desa Sukamanah",
      date: formattedDate,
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

  const handleDelete = (id) => {
    if (confirm("Apakah Anda yakin ingin menghapus artikel berita ini?")) {
      setBeritaList((prev) => prev.filter((b) => b.id !== id));
    }
  };

  const generateSlug = (text) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-") // Replace spaces with -
      .replace(/&/g, "-and-") // Replace & with 'and'
      .replace(/[^\w\-]+/g, "") // Remove all non-word chars
      .replace(/\-\-+/g, "-"); // Replace multiple - with single -
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content) {
      alert("Judul dan Konten berita wajib diisi!");
      return;
    }

    const slug = generateSlug(formData.title);

    if (editingItem) {
      setBeritaList((prev) =>
        prev.map((b) => (b.id === editingItem.id ? { ...b, ...formData, slug } : b))
      );
    } else {
      const newId = beritaList.length > 0 ? Math.max(...beritaList.map((b) => b.id)) + 1 : 1;
      const newItem = {
        id: newId,
        views: 0,
        ...formData,
        slug,
      };
      setBeritaList((prev) => [newItem, ...prev]);
    }
    setShowModal(false);
  };

  const filteredBerita = beritaList.filter((b) => {
    const query = search.toLowerCase();
    return (
      b.title.toLowerCase().includes(query) ||
      b.summary.toLowerCase().includes(query) ||
      b.content.toLowerCase().includes(query) ||
      b.category.toLowerCase().includes(query) ||
      b.author.toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 p-6 rounded-3xl border border-slate-800">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-emerald-400" />
            <span>Manajemen Berita & Kegiatan Desa</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Tambah, edit, dan hapus artikel berita atau pengumuman resmi Desa Sukamanah untuk publik.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-green-600/30 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Berita Baru</span>
        </button>
      </div>

      {/* Search Input Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari berdasarkan judul, kategori, ringkasan, atau isi berita..."
          className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-green-500"
        />
      </div>

      {/* Grid List Berita */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredBerita.length > 0 ? (
          filteredBerita.map((item) => (
          <div
            key={item.id}
            className="bg-slate-900 border border-slate-800/80 rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=500&fit=crop";
                  }}
                />
                <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-slate-800">
                  {item.category}
                </span>
              </div>

              <div className="p-5 space-y-3">
                <div className="flex items-center gap-4 text-[10px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    {item.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-slate-500" />
                    {item.author}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-white line-clamp-2 leading-snug">{item.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">{item.summary}</p>
              </div>
            </div>

            <div className="p-5 pt-0 flex gap-2">
              <button
                onClick={() => handleOpenPreview(item)}
                className="flex-1 flex items-center justify-center gap-1 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-semibold rounded-xl transition-all cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Pratinjau</span>
              </button>
              <button
                onClick={() => handleOpenEdit(item)}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-yellow-400 rounded-xl transition-all cursor-pointer"
                title="Edit Artikel"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="p-2 bg-slate-855 hover:bg-red-950/40 text-red-400 hover:text-red-300 rounded-xl border border-slate-800 hover:border-red-900/40 transition-all cursor-pointer"
                title="Hapus Artikel"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))
      ) : (
        <div className="col-span-full py-12 text-center bg-slate-900 border border-slate-800 rounded-2xl text-slate-500 text-xs font-semibold">
          Tidak ada artikel berita yang cocok dengan kriteria pencarian.
        </div>
      )}
    </div>

      {/* MODAL: Tambah/Edit Berita */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-800/80 flex items-center justify-between">
              <h2 className="text-base font-bold text-white">
                {editingItem ? "Edit Artikel Berita" : "Tulis Artikel Berita Baru"}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Judul Berita</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-green-500 transition-all"
                    placeholder="Contoh: Pembangunan Saluran Air Dusun 2..."
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Kategori</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-green-500 transition-all"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Foto Utama (File Upload)</label>
                  <div className="flex items-center gap-3">
                    {formData.image && (
                      <img
                        src={formData.image}
                        alt="Pratinjau"
                        className="w-10 h-10 rounded-xl object-cover border border-slate-800 flex-shrink-0"
                        onError={(e) => {
                          e.target.src = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=100&h=100&fit=crop";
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
                      className="w-full text-xs text-slate-450 file:mr-2 file:py-1.5 file:px-2.5 file:rounded-xl file:border-0 file:text-[10px] file:font-semibold file:bg-slate-800 file:text-white file:cursor-pointer hover:file:bg-slate-700 focus:outline-none"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Penulis (Author)</label>
                  <input
                    type="text"
                    required
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-green-500 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Ringkasan Singkat (Summary)</label>
                <textarea
                  required
                  rows={2}
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-green-500 transition-all resize-none"
                  placeholder="Ringkasan 1-2 kalimat untuk deskripsi kartu berita..."
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Konten Utama Berita</label>
                <textarea
                  required
                  rows={8}
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-green-500 transition-all"
                  placeholder="Tulis artikel berita secara detail di sini..."
                />
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 hover:bg-green-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-green-600/30 cursor-pointer"
                >
                  {editingItem ? "Simpan Perubahan" : "Terbitkan Berita"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Preview Berita */}
      {showPreviewModal && previewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-slate-800/80 flex items-center justify-between">
              <span className="bg-emerald-950 text-emerald-400 text-[10px] font-bold px-3 py-1 rounded-full border border-emerald-500/25">
                {previewItem.category}
              </span>
              <button
                onClick={() => setShowPreviewModal(false)}
                className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <h2 className="text-lg font-bold text-white leading-snug">{previewItem.title}</h2>

              <div className="flex items-center gap-4 text-[10px] text-slate-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  {previewItem.date}
                </span>
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-slate-500" />
                  {previewItem.author}
                </span>
              </div>

              <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-950">
                <img src={previewItem.image} alt={previewItem.title} className="w-full h-full object-cover" />
              </div>

              <p className="text-xs font-semibold text-emerald-400/90 leading-relaxed italic bg-emerald-950/20 border-l-4 border-emerald-500 p-3 rounded-r-xl">
                "{previewItem.summary}"
              </p>

              <div className="text-xs text-slate-300 leading-relaxed space-y-3 whitespace-pre-line pt-2">
                {previewItem.content}
              </div>
            </div>

            <div className="p-6 border-t border-slate-800/80 flex justify-end">
              <button
                onClick={() => setShowPreviewModal(false)}
                className="px-5 py-2 bg-slate-850 hover:bg-slate-800 text-slate-200 text-xs font-bold rounded-xl cursor-pointer"
              >
                Tutup Pratinjau
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBerita;
