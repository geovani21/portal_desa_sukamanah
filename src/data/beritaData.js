export const beritaDataList = [
  {
    id: 1,
    title: "Jalur Trekking Baru Puncak Megamendung Resmi Dibuka Bagi Wisatawan",
    summary:
      "Pemerintah Desa Sukamanah bersama kelompok sadar wisata (Pokdarwis) meresmikan rute pendakian dan trekking ramah keluarga di Puncak Megamendung.",
    content: `Kabar gembira bagi para pencinta petualangan dan keluarga! Jalur trekking baru menuju Puncak Megamendung kini resmi dibuka untuk umum. Pembangunan rute ini difokuskan pada keamanan wisatawan dengan menambahkan anak tangga kayu alami, pegangan tambang di area curam, serta penunjuk arah yang sangat jelas.

Ketua Pokdarwis Desa Wisata Sukamanah menjelaskan bahwa rute ini dirancang agar dapat dilalui oleh anak-anak berusia di atas 7 tahun dan lansia sehat. Di sepanjang rute pendakian, disediakan 3 pos peristirahatan (shelter) teduh dengan panorama langsung menghadap hamparan kebun krisan dan perbukitan hijau Megamendung.

Bagi pengunjung yang ingin merasakan sensasi berkemah di area puncak, pihak pengelola juga meluncurkan paket sewa tenda lengkap dengan peralatan masak.`,
    image:
      "https://cdn.digitaldesa.com/uploads/profil/32.01.26.2007/berita/ba1437b1746afb804be98020d112f52f.jpeg",
    date: "28 Juli 2026",
    author: "Admin Wisata",
    category: "Pegunungan",
    slug: "jalur-trekking-baru-megamendung",
    views: 120,
  },
  {
    id: 2,
    title: "Festival Danau Situ Sukamanah Hadirkan Lomba Dayung Tradisional dan Pameran Bunga",
    summary:
      "Menyambut liburan pertengahan tahun, Situ Sukamanah menggelar festival tahunan yang memadukan keindahan danau, sport tourism, dan budaya lokal.",
    content: `Desa Wisata Sukamanah sukses menggelar Festival Danau Situ Sukamanah. Acara tahunan ini menarik ribuan pengunjung lokal maupun mancanegara yang memadati area tepi danau sejak pagi hari.

Agenda utama festival kali ini adalah Lomba Dayung Perahu Tradisional antardesa serta pameran budidaya Bunga Krisan ekspor yang menjadi komoditas kebanggaan BUMDes Sukamanah. Selain itu, panggung seni budaya menampilkan tari Jaipong tradisional dan musik angklung interaktif.

Kepala Desa Sukamanah mengapresiasi tinggi kerja keras panitia. "Festival ini membuktikan bahwa integrasi antara keindahan alam danau dan keunikan budaya lokal mampu meningkatkan daya tarik ekowisata kita secara signifikan."`,
    image:
      "https://cdn.digitaldesa.com/uploads/profil/32.01.26.2007/berita/72dd3df3a8bad31bef1b29ea32aa14f9.jpeg",
    date: "13 Juli 2026",
    author: "Pokdarwis",
    category: "Festival",
    slug: "festival-danau-situ-sukamanah",
    views: 245,
  },
  {
    id: 3,
    title: "Kualitas Keasrian Curug Cilember Terjaga, Raih Penghargaan Ekowisata Terbaik",
    summary:
      "Curug Cilember meraih penghargaan bergengsi tingkat regional atas komitmen pelestarian keanekaragaman hayati dan pengelolaan sampah terpadu.",
    content: `Destinasi unggulan Curug Cilember di Desa Sukamanah kembali mengukir prestasi dengan menyabet penghargaan Ekowisata Berkelanjutan Terbaik tingkat Provinsi. Penghargaan ini diberikan atas keberhasilan pengelola dalam menerapkan sistem zero waste di area wisata air terjun.

Pengelola wisata menerapkan aturan ketat larangan membawa kemasan plastik sekali pakai ke area air terjun tingkat 7. Sebagai gantinya, disediakan kantong kain ramah lingkungan. Penataan taman kupu-kupu konservasi di dekat gerbang masuk juga dinilai sangat berkontribusi pada edukasi lingkungan.

Penghargaan ini memotivasi pengelola untuk terus berinovasi menjaga keasrian curug demi warisan generasi mendatang.`,
    image:
      "https://cdn.digitaldesa.com/uploads/profil/32.01.26.2007/berita/cd5e99a70168b5ed1feb2843a6eb8fcd.jpeg",
    date: "26 Juni 2026",
    author: "Admin Wisata",
    category: "Air Terjun",
    slug: "penghargaan-ekowisata-curug-cilember",
    views: 310,
  },
  {
    id: 4,
    title: "Pelatihan Pemandu Ekowisata Guna Tingkatkan Layanan dan Keselamatan Pengunjung",
    summary:
      "Pokdarwis Sukamanah menggelar sertifikasi pemandu wisata trekking hutan dan pemandu arung jeram bersama Basarnas.",
    content: `Guna meningkatkan standar pelayanan dan keselamatan di destinasi alam perbukitan dan perairan, Pokdarwis Desa Sukamanah mengadakan pelatihan intensif bagi 25 pemuda pemandu lokal.

Materi pelatihan meliputi teknik dasar pertolongan pertama pada kecelakaan (PPPK), pengenalan jalur navigasi hutan darurat, serta cara penyampaian edukasi sejarah dan hayati lokal kepada para wisatawan. Pelatihan ini melibatkan instruktur berpengalaman dari Basarnas dan Himpunan Pramuwisata Indonesia (HPI).

Dengan adanya pemandu bersertifikat, diharapkan kenyamanan dan keamanan pelancong saat menjelajahi alam Sukamanah semakin terjamin.`,
    image:
      "https://cdn.digitaldesa.com/uploads/profil/32.01.26.2007/berita/dbec5d52e311e2b10cf3ed0e5a97639b.jpeg",
    date: "6 April 2026",
    author: "Pokdarwis",
    category: "Edukasi",
    slug: "pelatihan-pemandu-wisata-alam",
    views: 95,
  },
];

export const getInitialBeritaData = () => {
  const saved = localStorage.getItem("sukamanah_berita");
  if (saved) {
    try {
      let parsed = JSON.parse(saved);
      let updated = false;

      // Update data default jika ada perbedaan di source code
      parsed = parsed.map(item => {
        const defaultItem = beritaDataList.find(d => d.id === item.id);
        if (defaultItem) {
          if (
            item.image !== defaultItem.image ||
            item.title !== defaultItem.title ||
            item.content !== defaultItem.content ||
            item.summary !== defaultItem.summary
          ) {
            updated = true;
            return { ...item, ...defaultItem };
          }
        }
        return item;
      });

      // Tambahkan item default jika ada yang kurang
      beritaDataList.forEach(defaultItem => {
        if (!parsed.some(item => item.id === defaultItem.id)) {
          parsed.push(defaultItem);
          updated = true;
        }
      });

      // Hapus item default yang sudah tidak ada di kode
      const defaultIds = beritaDataList.map(d => d.id);
      const filtered = parsed.filter(item => {
        return defaultIds.includes(item.id);
      });

      if (filtered.length !== parsed.length) {
        parsed = filtered;
        updated = true;
      }

      if (updated) {
        localStorage.setItem("sukamanah_berita", JSON.stringify(parsed));
      }
      return parsed;
    } catch (e) {
      console.error("Error parsing beritaData from localStorage", e);
    }
  }
  localStorage.setItem("sukamanah_berita", JSON.stringify(beritaDataList));
  return beritaDataList;
};
