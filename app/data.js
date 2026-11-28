// NusaStat — dataset statistik Indonesia.
// Setiap angka di bawah ini diverifikasi dari publikasi resmi (BPS, Bank
// Indonesia, Kementerian Keuangan, UNdata) pada 28 November 2026. Tiap deret
// mencatat sumber dan tahun rilisnya; halaman Metodologi menampilkan daftar
// sumber ini apa adanya. Tidak ada angka yang dikarang: bila suatu tahun
// tidak ditemukan publikasinya, deret itu tidak memuat tahun tersebut.

export const META = {
  country: "Indonesia",
  updated: "28 November 2026",
  currency: "Rupiah (Rp)",
  note: "Situs independen. Bukan situs resmi Badan Pusat Statistik (BPS).",
};

// Penduduk pertengahan tahun (juta jiwa). 2020 = Sensus Penduduk; 2021-2025 =
// proyeksi BPS berbasis Sensus 2020 (UNdata, seri yang sama).
// Sumber: BPS / UNdata, diakses 28 Nov 2026.
export const POPULATION = {
  unit: "juta jiwa",
  source: "BPS — Sensus Penduduk 2020 & Proyeksi Penduduk (via UNdata)",
  years: [2020, 2021, 2022, 2023, 2024, 2025],
  values: [270.2, 272.68, 275.72, 278.7, 281.6, 284.44],
  growth: { 2024: 1.04, 2025: 1.01 },
  census2020: 270203917,
  mid2024: 281603799,
};

// Persebaran penduduk menurut pulau, Semester I 2024 (persen).
// Sumber: Ditjen Dukcapil Kemendagri, Rilis Data Kependudukan Bersih Sem. I 2024.
// Rilis tersebut hanya merinci Jawa dan Sumatera; sisanya disajikan agregat
// ("Pulau lainnya") agar tidak ada angka yang dikarang.
export const ISLANDS = {
  source: "Ditjen Dukcapil Kemendagri — Data Kependudukan Bersih Semester I 2024",
  total: 282.48,
  rows: [
    { name: "Jawa", share: 55.93, people: 157.39 },
    { name: "Sumatera", share: 21.81, people: 61.58 },
    { name: "Pulau lainnya", share: 22.26, people: 63.51, note: "Kalimantan, Sulawesi, Bali & Nusa Tenggara, Maluku, Papua" },
  ],
};

// Sepuluh provinsi berpenduduk terbanyak, pertengahan 2024 (juta jiwa).
// Sumber: BPS — "Jumlah penduduk menurut provinsi", Infografis BPS 2024.
// `share` = pangsa terhadap penduduk nasional 281,6 juta (dihitung).
// `density` hanya diisi bila terverifikasi dari BPS 2024 (provinsi di Jawa);
// selebihnya null dan ditampilkan sebagai "–".
export const PROVINCES = {
  source: "BPS — Jumlah Penduduk menurut Provinsi, 2024",
  year: 2024,
  rows: [
    { name: "Jawa Barat", pop: 50.35, share: 17.88, density: 1359, capital: "Bandung" },
    { name: "Jawa Timur", pop: 41.92, share: 14.89, density: 870, capital: "Surabaya" },
    { name: "Jawa Tengah", pop: 37.89, share: 13.45, density: 1104, capital: "Semarang" },
    { name: "Sumatera Utara", pop: 15.59, share: 5.54, density: null, capital: "Medan" },
    { name: "Banten", pop: 12.43, share: 4.41, density: 1329, capital: "Serang" },
    { name: "DKI Jakarta", pop: 10.68, share: 3.79, density: 16165, capital: "Jakarta" },
    { name: "Sulawesi Selatan", pop: 9.46, share: 3.36, density: null, capital: "Makassar" },
    { name: "Lampung", pop: 9.42, share: 3.34, density: null, capital: "Bandar Lampung" },
    { name: "Sumatera Selatan", pop: 8.84, share: 3.14, density: null, capital: "Palembang" },
    { name: "Riau", pop: 6.73, share: 2.39, density: null, capital: "Pekanbaru" },
  ],
};

// Pertumbuhan ekonomi (PDB, % yoy). Sumber: BPS, rilis 5 Feb 2025 & rilis 2026.
export const GDP_GROWTH = {
  unit: "% (yoy)",
  source: "BPS — Pertumbuhan Ekonomi Indonesia",
  years: [2021, 2022, 2023, 2024, 2025],
  values: [3.7, 5.31, 5.05, 5.03, 5.11],
};

// PDB atas dasar harga berlaku (Rp triliun) dan PDB per kapita.
// Sumber: BPS, rilis 5 Februari 2025.
export const GDP_LEVEL = {
  source: "BPS — PDB atas dasar harga berlaku, rilis 5 Feb 2025",
  rows: [
    { year: 2020, gdp: null, perCapitaRp: 57.2, perCapitaUsd: null },
    { year: 2023, gdp: 20892.4, perCapitaRp: 75.0, perCapitaUsd: 4920 },
    { year: 2024, gdp: 22139.0, perCapitaRp: 78.62, perCapitaUsd: 4960 },
  ],
  q42024: 5674.9,
  consumption2024: 4.94,
  investment2024: 4.61,
};

// Inflasi tahun kalender (%). Sumber: BPS.
export const INFLATION = {
  unit: "%",
  source: "BPS — Inflasi tahun kalender",
  years: [2021, 2022, 2023, 2024, 2025],
  values: [1.87, 5.51, 2.61, 1.57, 2.92],
};

// Tingkat Pengangguran Terbuka, Agustus (%). Sumber: BPS (Sakernas).
export const UNEMPLOYMENT = {
  unit: "%",
  source: "BPS — Sakernas Agustus",
  years: [2021, 2022, 2023, 2024, 2025],
  values: [6.49, 5.86, 5.32, 4.91, 4.85],
  labourForceAug2024: 152.1,
  avgWageAug2024: 3.26,
};

// Tingkat kemiskinan (% penduduk). Maret & September tiap tahun.
// Sumber: BPS — Profil Kemiskinan di Indonesia (BRS).
export const POVERTY = {
  unit: "% penduduk",
  source: "BPS — Profil Kemiskinan di Indonesia",
  points: [
    { label: "Sep 2020", value: 10.19 },
    { label: "Mar 2021", value: 10.14 },
    { label: "Sep 2021", value: 9.71 },
    { label: "Mar 2022", value: 9.54 },
    { label: "Sep 2022", value: 9.57 },
    { label: "Mar 2023", value: 9.36 },
    { label: "Sep 2023", value: 9.22 },
    { label: "Mar 2024", value: 9.03 },
    { label: "Sep 2024", value: 8.57 },
    { label: "Mar 2025", value: 8.47 },
  ],
  sep2024: { rate: 8.57, people: 24.06, urban: 6.66, rural: 11.34, line: 595242 },
  mar2024: { rate: 9.03, people: 25.22 },
};

// Indeks Pembangunan Manusia (IPM). Sumber: BPS — Indeks Pembangunan Manusia.
export const HDI = {
  source: "BPS — Indeks Pembangunan Manusia 2024",
  years: [2020, 2021, 2023, 2024],
  values: [72.81, 73.16, 74.39, 75.02],
  components2024: {
    lifeExpectancy: 74.15,
    expectedSchooling: 13.21,
    meanSchooling: 8.85,
    adjustedExpenditure: 12.34,
  },
  topProvince: { name: "DKI Jakarta", value: 84.15 },
};

// Fakta dasar negara. Sumber: BPS.
export const FACTS = {
  source: "BPS",
  landAreaKm2: 1890179.78,
  islands: 17380,
  languages: 718,
  provinces: 38,
  worldPopRank: 4,
};

// Daftar sumber lengkap untuk halaman Metodologi.
export const SOURCES = [
  {
    name: "Badan Pusat Statistik (BPS)",
    what: "Penduduk, PDB, inflasi, pengangguran, kemiskinan, IPM, PDRB provinsi",
    url: "bps.go.id",
    accessed: "28 Nov 2026",
  },
  {
    name: "UNdata (United Nations)",
    what: "Deret penduduk pertengahan tahun 2020–2025 berbasis Sensus 2020 & proyeksi BPS",
    url: "data.un.org",
    accessed: "28 Nov 2026",
  },
  {
    name: "Ditjen Dukcapil, Kemendagri",
    what: "Persebaran penduduk menurut pulau, Semester I 2024",
    url: "dukcapil.kemendagri.go.id",
    accessed: "28 Nov 2026",
  },
  {
    name: "Kementerian Keuangan RI",
    what: "Siaran pers pertumbuhan ekonomi 2024 (5,03%)",
    url: "kemenkeu.go.id",
    accessed: "28 Nov 2026",
  },
];
