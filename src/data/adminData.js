import { umkmDataList } from "./umkmData";
import { beritaDataList } from "./beritaData";

// 1. Generate 105 realistic Citizen Records for Desa Sukamanah
export const initialWargaData = Array.from({ length: 105 }, (_, i) => {
  const idNum = i + 1;
  const id = `W-${idNum.toString().padStart(3, "0")}`;

  const maleNames = [
    "Slamet Riyadi", "Ahmad Sanusi", "Dedi Kurniawan", "Cecep Supriadi", "Bambang Sudirman",
    "Agus Setiawan", "Budi Santoso", "Hendra Wijaya", "Eko Prasetyo", "Tri Wibowo",
    "Joko Susilo", "Sugeng Raharjo", "Maman Suherman", "Suryadi Pratama", "Cecep Hidayat",
    "Supriatna Saputra", "Dadan Ramdani", "Wawan Gunawan", "Ade Kurnia", "Yayat Hidayat",
    "Tatang Sutarman", "Asep Sunandar", "Ujang Hermawan", "Iwan Setiawan", "Dadang Hawari",
    "Rudi Hartono", "Indra Gunawan", "Fajar Nugraha", "Rian Hidayat", "Denny Sumargo",
    "Aris Munandar", "Gilang Ramadhan", "Heri Irawan", "Irfan Hakim", "Lukman Sardi",
    "Muhammad Rizky", "Naufal Ahmad", "Oman Abdurrahman", "Panji Pragiwaksono", "Qomaruddin",
    "Reza Rahadian", "Syarif Hidayatullah", "Taufik Hidayat", "Umar Ismail", "Viky Sianipar",
    "Wahyu Hidayat", "Yuda Pratama", "Zainal Abidin", "Andi Wijaya", "Bayu Skak",
    "Candra Darusman", "Dody Sudrajat", "Erik Soekarno", "Ferry Maryadi", "Guntur Bumi"
  ];

  const femaleNames = [
    "Siti Rahmawati", "Rina Marlina", "Dewi Sartika", "Nurhayati", "Sri Wahyuni",
    "Nining Suryani", "Fitri Handayani", "Ratna Sari", "Euis Komariah", "Cicih Paramida",
    "Dewi Lestari", "Siti Rahayu", "Marsini", "Tini Suhartini", "Eni Nuraeni",
    "Iis Dahlia", "Yanti Larasati", "Sri Mulyani", "Kartini Kurnia", "Lilis Karlina",
    "Anita Ratnasari", "Bunga Citra", "Dian Sastrowardoyo", "Endah Laras", "Farida Nurhan",
    "Gita Gutawa", "Hesti Purwadinata", "Ira Wibowo", "Julia Perez", "Kiki Amalia",
    "Laudya Cynthia", "Maya Estianty", "Nia Ramadhani", "Olla Ramlan", "Prilly Latuconsina",
    "Raisa Andriana", "Shandy Aulia", "Titi Kamal", "Ussy Sulistiawaty", "Vina Panduwinata",
    "Wika Salim", "Yuni Shara", "Zaskia Gotik", "Ayu Ting Ting", "Bella Saphira",
    "Chika Jessica", "Desy Ratnasari", "Elvy Sukaesih", "Feni Rose", "Gracia Indri"
  ];

  const isMale = i % 2 === 0;
  const namaList = isMale ? maleNames : femaleNames;
  const nama = namaList[Math.floor(i / 2) % namaList.length] + (i >= 50 ? ` ${i}` : "");
  const gender = isMale ? "Laki-laki" : "Perempuan";

  const rwNum = (i % 5) + 1;
  const rw = `RW 0${rwNum}`;
  const rt = `0${(i % 4) + 1}`;

  const birthDay = (10 + (i % 20)).toString().padStart(2, "0");
  const birthMonth = (1 + (i % 12)).toString().padStart(2, "0");
  const birthYear = (70 + (i % 35)).toString();
  const nik = `32010${rwNum}${birthDay}${birthMonth}${birthYear}000${(i % 9) + 1}`;
  const kk = `32010123041000${(10 + i).toString()}`;

  const usia = 5 + (i * 3) % 70;
  const bpjsOptions = ["Aktif (KIS)", "Aktif (Mandiri)", "Tidak Aktif"];
  const bpjs = bpjsOptions[i % 3];

  const pendidikanOptions = [
    "SD / Sederajat",
    "SMP / Sederajat",
    "SMA / Sederajat",
    "Diploma (D1-D3)",
    "Sarjana (S1)",
    "Pascasarjana (S2/S3)"
  ];
  let pendidikan = "SD / Sederajat";
  if (usia >= 22) {
    pendidikan = pendidikanOptions[i % pendidikanOptions.length];
  } else if (usia >= 18) {
    pendidikan = "SMA / Sederajat";
  } else if (usia >= 12) {
    pendidikan = "SMP / Sederajat";
  } else {
    pendidikan = "SD / Sederajat";
  }

  const pekerjaanOptions = [
    "Petani / Buruh Tani",
    "Pedagang & UMKM",
    "Karyawan Swasta",
    "Wiraswasta / Jasa",
    "PNS / TNI / Polri",
    "Ibu Rumah Tangga / Lainnya"
  ];
  const pekerjaan = usia < 18 ? "Pelajar / Mahasiswa" : pekerjaanOptions[i % pekerjaanOptions.length];

  return {
    id,
    nik,
    nama,
    gender,
    rt,
    rw,
    usia,
    bpjs,
    kk,
    pendidikan,
    pekerjaan,
  };
});

// 2. Layanan Pengaduan Data
export const initialLaporanData = [
  { id: "PGD-101", tanggal: "2026-07-27", pelapor: "Slamet Riyadi", nik: "3201011508850001", jenis: "Pengaduan Fasilitas", isi: "Lampu PJU di pertigaan RW 01 mati sejak 2 hari lalu.", status: "Baru", tanggapan: "" },
  { id: "PGD-102", tanggal: "2026-07-26", pelapor: "Ahmad Sanusi", nik: "3201011003780005", jenis: "Pengaduan Keamanan", isi: "Pos ronda RW 02 perlu tambahan penerangan malam.", status: "Diproses", tanggapan: "Petugas telah menjadwalkan pemasangan bohlam baru." },
  { id: "PGD-103", tanggal: "2026-07-25", pelapor: "Rina Marlina", nik: "3201015509920002", jenis: "SKTM", isi: "Permohonan SKTM untuk persyaratan beasiswa kuliah anak.", status: "Selesai", tanggapan: "Surat telah dicetak dan dapat diambil di Balai Desa." },
  { id: "PGD-104", tanggal: "2026-07-24", pelapor: "Dedi Kurniawan", nik: "3201012004830004", jenis: "SKU", isi: "Permohonan Surat Keterangan Usaha warung sembako.", status: "Selesai", tanggapan: "Dokumen terverifikasi dan disetujui." },
  { id: "PGD-105", tanggal: "2026-07-23", pelapor: "Siti Rahmawati", nik: "3201014211900003", jenis: "Pengaduan Kebersihan", isi: "Penumpukan sampah liar di pinggir kali RW 03.", status: "Diproses", tanggapan: "Tim kebersihan desa sudah menuju lokasi." },
  { id: "PGD-106", tanggal: "2026-07-22", pelapor: "Cecep Supriadi", nik: "3201010101750007", jenis: "Surat Pengantar KTP", isi: "Pengajuan surat pengantar penggantian KTP rusak.", status: "Selesai", tanggapan: "Surat disahkan oleh Sekretaris Desa." },
  { id: "PGD-107", tanggal: "2026-07-21", pelapor: "Dewi Sartika", nik: "3201016806950001", jenis: "Pengaduan Jalan", isi: "Jalan berlubang di dekat Posyandu RW 04 berbahaya bagi pengendara motor.", status: "Baru", tanggapan: "" },
];

// 3. Aparat Pemerintahan Data (14 Aparat Desa Lengkap dari Struktur Resmi)
export const initialAparatData = [
  { id: "APR-01", ranking: 1, nama: "Hj. Irmayani, S.H.", jabatan: "Kepala Desa", telepon: "0812-3456-7890", status: "Aktif", foto: "https://cdn.digitaldesa.com/uploads/profil/32.01.26.2007/staff/3dd608cda6e6695788c30419ea37aa55.jpg" },
  { id: "APR-02", ranking: 2, nama: "Ade Rohmanudden", jabatan: "Sekretaris Desa", telepon: "0813-4567-8901", status: "Aktif", foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=center" },
  { id: "APR-03", ranking: 3, nama: "Muhamad Daerobi", jabatan: "Kasi Pemerintahan", telepon: "0814-5678-9012", status: "Aktif", foto: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=center" },
  { id: "APR-04", ranking: 4, nama: "Ikawati", jabatan: "Kasi Kesejahteraan", telepon: "0815-6789-0123", status: "Aktif", foto: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=center" },
  { id: "APR-05", ranking: 5, nama: "Zenal Mutaqin, S.Pd", jabatan: "Kasi Pelayanan", telepon: "0816-7890-1234", status: "Aktif", foto: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=center" },
  { id: "APR-06", ranking: 6, nama: "Siti Ulfa Lestari, S.M.", jabatan: "Kaur Keuangan", telepon: "0817-8901-2345", status: "Aktif", foto: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop&crop=center" },
  { id: "APR-07", ranking: 7, nama: "Supriatna", jabatan: "Kaur Umum & TU", telepon: "0819-0123-4567", status: "Aktif", foto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=center" },
  { id: "APR-08", ranking: 8, nama: "Ikbal Bahtiar", jabatan: "Kaur Perencanaan", telepon: "0818-9012-3456", status: "Aktif", foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=center" },
  { id: "APR-09", ranking: 9, nama: "Jaji", jabatan: "Kasatgas Linmas", telepon: "0825-5678-9012", status: "Aktif", foto: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&h=400&fit=crop&crop=center" },
  { id: "APR-10", ranking: 10, nama: "Hasan", jabatan: "Ulu-Ulu", telepon: "0826-7890-1234", status: "Aktif", foto: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=center" },
  { id: "APR-11", ranking: 11, nama: "M. Wahyunadin & H. Hupni", jabatan: "P2N", telepon: "0827-8901-2345", status: "Aktif", foto: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop&crop=center" },
  { id: "APR-12", ranking: 12, nama: "Udin Saepudin", jabatan: "Kepala Dusun I", telepon: "0821-1234-5678", status: "Aktif", foto: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&h=400&fit=crop&crop=center" },
  { id: "APR-13", ranking: 13, nama: "Ujang Sapei", jabatan: "Kepala Dusun II", telepon: "0822-2345-6789", status: "Aktif", foto: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&h=400&fit=crop&crop=center" },
  { id: "APR-14", ranking: 14, nama: "Prastyawan", jabatan: "Kepala Dusun III", telepon: "0823-3456-7890", status: "Aktif", foto: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop&crop=center" },
];

// 4. UMKM Data (Derived 100% directly from umkmDataList)
export const initialUmkmAdminData = umkmDataList.map((u) => ({
  id: `UMK-0${u.id}`,
  namaUsaha: u.name,
  pemilik: u.owner,
  kategori: u.category,
  omset: u.omset || "Rp 8 Jt/bln",
  status: u.status || "Disetujui",
  location: u.location,
  rw: u.rw,
}));

// 5. Berita Data (Derived 100% directly from beritaDataList)
export const initialBeritaAdminData = beritaDataList.map((b) => ({
  id: `BRT-0${b.id}`,
  judul: b.title,
  penulis: b.author,
  kategori: b.category,
  tanggal: b.date,
  views: b.views,
  status: "Dipublikasikan",
}));

// LocalStorage Helper Functions
export const getInitialWargaData = () => {
  const storedWarga = localStorage.getItem("sukamanah_warga");
  if (storedWarga) {
    try {
      const parsed = JSON.parse(storedWarga);
      const needsMigration = parsed.some(
        (w) => !w.kk || w.kk === w.nik || !w.pendidikan || !parsed.some((x) => x.pekerjaan === "Pelajar / Mahasiswa")
      );
      if (needsMigration) {
        localStorage.setItem("sukamanah_warga", JSON.stringify(initialWargaData));
        return initialWargaData;
      }
      return parsed;
    } catch (e) {
      return initialWargaData;
    }
  } else {
    localStorage.setItem("sukamanah_warga", JSON.stringify(initialWargaData));
    return initialWargaData;
  }
};

export const getInitialAparatData = () => {
  const storedAparat = localStorage.getItem("sukamanah_aparat");
  if (storedAparat) {
    try {
      const parsed = JSON.parse(storedAparat);
      // Auto-update jika nama aparat kedua tidak sama dengan "Ade Rohmanudden" atau foto Kades masih menggunakan Unsplash
      if (
        (parsed[1] && parsed[1].nama !== "Ade Rohmanudden") ||
        (parsed[0] && parsed[0].foto.includes("unsplash.com"))
      ) {
        localStorage.setItem("sukamanah_aparat", JSON.stringify(initialAparatData));
        return initialAparatData;
      }
      return parsed;
    } catch (e) {
      console.error("Error parsing storedAparat", e);
    }
  }
  localStorage.setItem("sukamanah_aparat", JSON.stringify(initialAparatData));
  return initialAparatData;
};

export const getInitialLaporanData = () => {
  const storedLaporan = localStorage.getItem("sukamanah_laporan");
  if (storedLaporan) {
    return JSON.parse(storedLaporan);
  } else {
    localStorage.setItem("sukamanah_laporan", JSON.stringify(initialLaporanData));
    return initialLaporanData;
  }
};
