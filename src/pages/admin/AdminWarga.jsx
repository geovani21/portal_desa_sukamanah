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
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const [showModal, setShowModal] = useState(false);
  const [editingWarga, setEditingWarga] = useState(null);

  const [formData, setFormData] = useState({
    nik: "",
    kk: "",
    nama: "",
    gender: "Laki-laki",
    rt: "01",
    rw: "RW 01",
    usia: "",
    bpjs: "Aktif (KIS)",
    pendidikan: "SD / Sederajat",
    pekerjaan: "Petani / Buruh Tani",
  });

  const handleOpenAdd = () => {
    setEditingWarga(null);
    setFormData({
      nik: "",
      kk: "",
      nama: "",
      gender: "Laki-laki",
      rt: "01",
      rw: "RW 01",
      usia: "",
      bpjs: "Aktif (KIS)",
      pendidikan: "SD / Sederajat",
      pekerjaan: "Petani / Buruh Tani",
    });
    setShowModal(true);
  };

  const handleOpenEdit = (w) => {
    setEditingWarga(w);
    setFormData({
      nik: w.nik || "",
      kk: w.kk || "",
      nama: w.nama || "",
      gender: w.gender || "Laki-laki",
      rt: w.rt || "01",
      rw: w.rw || "RW 01",
      usia: w.usia || "",
      bpjs: w.bpjs || "Aktif (KIS)",
      pendidikan: w.pendidikan || "SD / Sederajat",
      pekerjaan: w.pekerjaan || "Petani / Buruh Tani",
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus data warga ini?")) {
      setWargaList((prev) => prev.filter((w) => w.id !== id));
      // Reset to page 1 if current page becomes empty
      const updatedTotalItems = wargaList.length - 1;
      const updatedTotalPages = Math.ceil(updatedTotalItems / itemsPerPage);
      if (currentPage > updatedTotalPages && updatedTotalPages > 0) {
        setCurrentPage(updatedTotalPages);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingWarga) {
      setWargaList((prev) =>
        prev.map((w) => (w.id === editingWarga.id ? { ...w, ...formData, usia: Number(formData.usia) || 30 } : w))
      );
    } else {
      const newWarga = {
        id: `W-${(wargaList.length + 1).toString().padStart(3, "0")}`,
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
      { key: "kk", label: "Nomor KK" },
      { key: "nama", label: "Nama Warga" },
      { key: "gender", label: "Jenis Kelamin" },
      { key: "rw", label: "Wilayah RW" },
      { key: "rt", label: "RT" },
      { key: "usia", label: "Usia" },
      { key: "bpjs", label: "Status BPJS" },
      { key: "pendidikan", label: "Pendidikan" },
      { key: "pekerjaan", label: "Pekerjaan" },
    ];
    exportToCSV("data_kependudukan_warga_sukamanah", wargaList, headers);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const filteredWarga = wargaList.filter((w) => {
    const query = search.toLowerCase();
    return (
      w.nama.toLowerCase().includes(query) ||
      w.nik.includes(query) ||
      (w.kk && w.kk.includes(query)) ||
      w.rw.toLowerCase().includes(query)
    );
  });

  // Pagination Math
  const totalItems = filteredWarga.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredWarga.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 p-6 rounded-3xl border border-slate-800">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-400" />
            <span>Manajemen Kependudukan (Warga CRUD)</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Kelola data NIK, KK, pendidikan, pekerjaan, dan status BPJS seluruh warga Desa Sukamanah.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-slate-700 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-green-600/30 transition-all cursor-pointer"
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
          onChange={handleSearchChange}
          placeholder="Cari berdasarkan nama, NIK, No. KK, atau RW..."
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
                <th className="p-3.5">No. KK</th>
                <th className="p-3.5">Nama Warga</th>
                <th className="p-3.5">Gender</th>
                <th className="p-3.5">Wilayah</th>
                <th className="p-3.5">Pendidikan</th>
                <th className="p-3.5">Pekerjaan</th>
                <th className="p-3.5">Usia</th>
                <th className="p-3.5">BPJS</th>
                <th className="p-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {currentItems.length > 0 ? (
                currentItems.map((w) => (
                  <tr key={w.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3.5 font-mono text-slate-400">{w.nik}</td>
                    <td className="p-3.5 font-mono text-slate-400">{w.kk || "-"}</td>
                    <td className="p-3.5 font-bold text-white">{w.nama}</td>
                    <td className="p-3.5">{w.gender}</td>
                    <td className="p-3.5">{w.rw} / RT {w.rt}</td>
                    <td className="p-3.5 text-slate-300">{w.pendidikan || "-"}</td>
                    <td className="p-3.5 text-slate-300">{w.pekerjaan || "-"}</td>
                    <td className="p-3.5">{w.usia} thn</td>
                    <td className="p-3.5">
                      <span className="bg-slate-800 text-emerald-400 px-2 py-0.5 rounded font-medium border border-slate-700 text-[10px]">
                        {w.bpjs}
                      </span>
                    </td>
                    <td className="p-3.5 text-right space-x-1">
                      <button
                        onClick={() => handleOpenEdit(w)}
                        className="p-1.5 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 rounded-lg border border-emerald-500/30 cursor-pointer inline-flex"
                        title="Edit Warga"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(w.id)}
                        className="p-1.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg border border-red-500/30 cursor-pointer inline-flex"
                        title="Hapus Warga"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10" className="p-8 text-center text-slate-500">
                    Tidak ada data warga ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between bg-slate-900 border border-slate-800 px-4 py-3 rounded-2xl">
          <div className="flex flex-1 justify-between sm:hidden">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="relative inline-flex items-center rounded-xl bg-slate-850 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-slate-800 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              Sebelumnya
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="relative ml-3 inline-flex items-center rounded-xl bg-slate-850 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-slate-800 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              Berikutnya
            </button>
          </div>
          <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
            <div>
              <p className="text-xs text-slate-400">
                Menampilkan <span className="font-bold text-white">{indexOfFirstItem + 1}</span> sampai <span className="font-bold text-white">{Math.min(indexOfLastItem, totalItems)}</span> dari <span className="font-bold text-white">{totalItems}</span> data warga
              </p>
            </div>
            <div>
              <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm gap-1" aria-label="Pagination">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center rounded-xl px-3 py-2 bg-slate-800 text-xs font-bold text-slate-400 hover:bg-slate-700 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                >
                  Sebelumnya
                </button>
                {Array.from({ length: totalPages }, (_, idx) => {
                  const pageNum = idx + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`relative inline-flex items-center rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer transition-all ${
                        currentPage === pageNum
                          ? "bg-green-600 text-white z-10 shadow-lg shadow-green-600/25"
                          : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="relative inline-flex items-center rounded-xl px-3 py-2 bg-slate-800 text-xs font-bold text-slate-400 hover:bg-slate-700 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                >
                  Berikutnya
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}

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
                  <label className="block text-slate-400 mb-1">Nomor Kartu Keluarga (KK)</label>
                  <input
                    type="text"
                    maxLength={16}
                    value={formData.kk}
                    onChange={(e) => setFormData({ ...formData, kk: e.target.value })}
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
                    <label className="block text-slate-400 mb-1">RT</label>
                    <select
                      value={formData.rt}
                      onChange={(e) => setFormData({ ...formData, rt: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                    >
                      <option value="01">RT 01</option>
                      <option value="02">RT 02</option>
                      <option value="03">RT 03</option>
                      <option value="04">RT 04</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Usia (Tahun)</label>
                    <input
                      type="number"
                      value={formData.usia}
                      onChange={(e) => {
                        const val = e.target.value;
                        const ageNum = Number(val);
                        setFormData((prev) => ({
                          ...prev,
                          usia: val,
                          pekerjaan: val !== "" && ageNum < 18 ? "Pelajar / Mahasiswa" : prev.pekerjaan
                        }));
                      }}
                      required
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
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

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1">Pendidikan Terakhir</label>
                    <select
                      value={formData.pendidikan}
                      onChange={(e) => setFormData({ ...formData, pendidikan: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                    >
                      <option value="SD / Sederajat">SD / Sederajat</option>
                      <option value="SMP / Sederajat">SMP / Sederajat</option>
                      <option value="SMA / Sederajat">SMA / Sederajat</option>
                      <option value="Diploma (D1-D3)">Diploma (D1-D3)</option>
                      <option value="Sarjana (S1)">Sarjana (S1)</option>
                      <option value="Pascasarjana (S2/S3)">Pascasarjana (S2/S3)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Pekerjaan</label>
                    <select
                      value={formData.pekerjaan}
                      onChange={(e) => setFormData({ ...formData, pekerjaan: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                    >
                      <option value="Petani / Buruh Tani">Petani / Buruh Tani</option>
                      <option value="Pedagang & UMKM">Pedagang & UMKM</option>
                      <option value="Karyawan Swasta">Karyawan Swasta</option>
                      <option value="Wiraswasta / Jasa">Wiraswasta / Jasa</option>
                      <option value="PNS / TNI / Polri">PNS / TNI / Polri</option>
                      <option value="Pelajar / Mahasiswa">Pelajar / Mahasiswa</option>
                      <option value="Ibu Rumah Tangga / Lainnya">Ibu Rumah Tangga / Lainnya</option>
                    </select>
                  </div>
                </div>

              </div>
              <div className="pt-2 flex justify-end gap-2 shrink-0 border-t border-slate-800/80 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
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
