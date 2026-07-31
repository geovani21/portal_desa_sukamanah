export const umkmDataList = [
  {
    id: 1,
    name: "Kerajinan Bambu Jaya Sukamanah",
    category: "Kerajinan",
    owner: "Ibu Siti Rahayu",
    description: "Produk kerajinan bambu bermutu tinggi dengan kombinasi sentuhan tradisional & modern.",
    image: "https://indonesiakaya.com/wp-content/uploads/2020/10/Dari_bambu_masyarakat_Sukabumi_bisa_membuat_berbagai_keperluan_penunjang_seperti_nampan_dudukan_lampu_hingga_berbagai_wadah_l.jpg",
    location: "Dusun 1, RT 02/RW 03",
    rw: "RW 03 Cikaret",
    whatsapp: "https://wa.me/628123456789",
    omset: "Rp 8 Jt/bln",
    status: "Disetujui"
  },
  {
    id: 2,
    name: "Kopi Desa Aroma Megamendung",
    category: "Minuman",
    owner: "Bapak Ahmad Fauzi",
    description: "Kopi arabika khas lereng Megamendung dengan rasa otentik sangrai tradisional.",
    image: "https://paseban.co.id/wp-content/uploads/2021/11/kopi-megamendung-paseban-1.jpg",
    location: "Dusun 2, RT 01/RW 02",
    rw: "RW 02 Karangsari",
    whatsapp: "https://wa.me/628123456788",
    omset: "Rp 15 Jt/bln",
    status: "Disetujui"
  },
  {
    id: 3,
    name: "Batik Tulis Khas Sukamanah",
    category: "Fashion",
    owner: "Ibu Dewi Lestari",
    description: "Batik tulis bermotif flora pegunungan khas Desa Sukamanah buatan perajin lokal.",
    image: "https://smexpo.pertamina.com/data-smexpo/images/products/3009/galleries/2023031511014098065_1715080723.jpg",
    location: "Dusun 3, RT 03/RW 01",
    rw: "RW 01 Krajan",
    whatsapp: "https://wa.me/628123456787",
    omset: "Rp 10 Jt/bln",
    status: "Disetujui"
  },
  {
    id: 4,
    name: "Keripik Singkong Renyah RW 04",
    category: "Makanan",
    owner: "Bapak Joko Susilo",
    description: "Keripik singkong gurih renyah aneka varian rasa produk olahan warga RW 04.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZjHdYPGSAuyXniOi1HV8ThBlSkI3jDACvObfrfOtm1euc79-SDcBnOXw&s=10",
    location: "Dusun 1, RT 04/RW 02",
    rw: "RW 02 Karangsari",
    whatsapp: "https://wa.me/628123456786",
    omset: "Rp 5 Jt/bln",
    status: "Menunggu Validasi"
  },
  {
    id: 5,
    name: "Madu Hutan Murni Megamendung",
    category: "Makanan",
    owner: "Bapak Sugeng Raharjo",
    description: "Madu hutan murni 100% dari lebah liar kawasan hutan alam Desa Sukamanah.",
    image: "https://www.royalbeebrothers.com/cdn/shop/articles/What_is_forest_honey_68b80c5e-4225-4d00-8e5d-08349a8bc21c.jpg?v=1782485087&width=535",
    location: "Dusun 2, RT 02/RW 03",
    rw: "RW 03 Cikaret",
    whatsapp: "https://wa.me/628123456785",
    omset: "Rp 12 Jt/bln",
    status: "Disetujui"
  },
  {
    id: 6,
    name: "Anyaman Rotan & Enceng Sukamulya",
    category: "Kerajinan",
    owner: "Ibu Marsini",
    description: "Kerajinan anyaman mebel dan perabot rotan berkualitas tinggi ramah lingkungan.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA5t4Mc_WXjKg3ZzjVAcpVskDOeZ1HjfWND79b3ncnSA&s",
    location: "Dusun 3, RT 01/RW 02",
    rw: "RW 05 Sukamulya",
    whatsapp: "https://wa.me/628123456784",
    omset: "Rp 7 Jt/bln",
    status: "Disetujui"
  },
];

export const getInitialUmkmData = () => {
  const saved = localStorage.getItem("umkmData");
  if (saved) {
    try {
      let parsed = JSON.parse(saved);
      let updated = false;

      // Update data default jika ada perbedaan di source code
      parsed = parsed.map(item => {
        const defaultItem = umkmDataList.find(d => d.id === item.id);
        if (defaultItem) {
          if (
            item.image !== defaultItem.image ||
            item.name !== defaultItem.name ||
            item.description !== defaultItem.description ||
            item.owner !== defaultItem.owner ||
            item.category !== defaultItem.category ||
            item.status !== defaultItem.status
          ) {
            updated = true;
            return { ...item, ...defaultItem };
          }
        }
        return item;
      });

      // Tambahkan item default jika ada yang kurang
      umkmDataList.forEach(defaultItem => {
        if (!parsed.some(item => item.id === defaultItem.id)) {
          parsed.push(defaultItem);
          updated = true;
        }
      });

      if (updated) {
        localStorage.setItem("umkmData", JSON.stringify(parsed));
      }
      return parsed;
    } catch (e) {
      console.error("Error parsing umkmData from localStorage", e);
    }
  }
  localStorage.setItem("umkmData", JSON.stringify(umkmDataList));
  return umkmDataList;
};
