export const desaInfo = {
  name: "Desa Sukamanah",
  subdistrict: "Megamendung",
  regency: "Kabupaten Bogor",
  province: "Jawa Barat",
  population: 5840,
  families: 1860,
  rwCount: 5,
  rtCount: 20,
  area: "452 Ha",
  borderNorth: "Desa Sukaresmi",
  borderSouth: "Desa Cilember",
  borderEast: "Desa Cipayung",
  borderWest: "Desa Megamendung",
};

export const rwPolygons = [
  {
    id: "RW 01",
    name: "RW 01 Krajan",
    points: "110,70 190,45 220,125 195,245 130,265 85,190",
    color: "#a855f7",
    fillColor: "#a855f7",
    labelPos: { x: 145, y: 140 },
    population: 1120,
  },
  {
    id: "RW 02",
    name: "RW 02 Karangsari",
    points: "190,45 310,30 300,165 225,215 220,125",
    color: "#06b6d4",
    fillColor: "#06b6d4",
    labelPos: { x: 250, y: 95 },
    population: 1250,
  },
  {
    id: "RW 03",
    name: "RW 03 Cikaret",
    points: "310,30 360,55 315,235 245,210 300,165",
    color: "#10b981",
    fillColor: "#10b981",
    labelPos: { x: 310, y: 175 },
    population: 980,
  },
  {
    id: "RW 04",
    name: "RW 04 Pasirjaya",
    points: "130,265 195,245 225,215 245,210 240,270 230,345 140,315",
    color: "#eab308",
    fillColor: "#eab308",
    labelPos: { x: 195, y: 290 },
    population: 1340,
  },
  {
    id: "RW 05",
    name: "RW 05 Sukamulya",
    points: "230,345 240,270 245,210 315,235 360,260 310,375 270,385",
    color: "#f43f5e",
    fillColor: "#f43f5e",
    labelPos: { x: 295, y: 330 },
    population: 1150,
  },
];

export const mapMarkers = [
  { id: "balai-desa", name: "Balai Desa", category: "Balai Desa", icon: "Building2", x: 190, y: 160, color: "#2563eb", description: "Pusat Pelayanan & Pemerintahan Desa Sukamanah" },
  { id: "sdn-sukamanah", name: "SDN Sukamanah", category: "Sekolah", icon: "GraduationCap", x: 232, y: 100, color: "#7c3aed", description: "Sekolah Dasar Negeri Sukamanah" },
  { id: "masjid-al-ikhlas", name: "Masjid Al-Ikhlas", category: "Masjid", icon: "Mosque", x: 230, y: 185, color: "#d97706", description: "Masjid Utama RW 02 & RW 04" },
  { id: "mushola-nurul-iman", name: "Mushola Nurul Iman", category: "Masjid", icon: "Mosque", x: 310, y: 145, color: "#d97706", description: "Mushola Warga RW 03" },
  { id: "posyandu-sukamanah", name: "Posyandu Sukamanah", category: "Posyandu", icon: "Users", x: 195, y: 265, color: "#db2777", description: "Pos Pelayanan Kesehatan Balita & Ibu" },
  { id: "lapangan-rw01", name: "Lapangan", category: "Lapangan", icon: "TreePine", x: 155, y: 155, color: "#16a34a", description: "Lapangan Olahraga Serbaguna RW 01" },
  { id: "lapangan-rw05", name: "Lapangan RW 05", category: "Lapangan", icon: "TreePine", x: 280, y: 285, color: "#16a34a", description: "Lapangan Olahraga RW 05" },
  { id: "pos-ronda", name: "Pos Ronda", category: "Pos Ronda", icon: "Shield", x: 260, y: 175, color: "#ea580c", description: "Pos Keamanan Lingkungan RW 02" },
  { id: "cctv-01", name: "CCTV Utama RW 01", category: "CCTV", icon: "Camera", x: 172, y: 65, color: "#06b6d4", description: "Kamera Pengawas Akses Masuk RW 01" },
  { id: "cctv-02", name: "CCTV Mushola RW 03", category: "CCTV", icon: "Camera", x: 330, y: 105, color: "#06b6d4", description: "Kamera Pemantau Area Mushola RW 03" },
  { id: "cctv-03", name: "CCTV Posyandu RW 04", category: "CCTV", icon: "Camera", x: 160, y: 240, color: "#06b6d4", description: "Kamera Pemantau Posyandu & RW 04" },
  { id: "cctv-04", name: "CCTV Gerbang RW 05", category: "CCTV", icon: "Camera", x: 312, y: 325, color: "#06b6d4", description: "Kamera Pemantau Gerbang Utama RW 05" },
];

export const layerCategories = [
  { id: "all", label: "Semua Layer", icon: "Layers" },
  { id: "Fasilitas Umum", label: "Fasilitas", icon: "Building2" },
  { id: "Keamanan", label: "Keamanan", icon: "Shield" },
];

export const emergencyContacts = [
  { id: "ambulance", name: "Ambulans Desa", icon: "Ambulance", phone: "0812-3456-7890", description: "Layanan darurat medis", color: "#ef4444" },
  { id: "pemadam", name: "Pemadam Kebakaran", icon: "Flame", phone: "0821-1234-5678", description: "Layanan kebakaran", color: "#f97316" },
];
