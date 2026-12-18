// DATA WAJIB • Modul PWD109 halaman 14, Kasus 2. Jangan ubah isi atau urutannya.
const namaDestinasi = [
  "Pantai Parai Tenggiri",
  "Pantai Matras",
  "Museum Timah Indonesia",
  "Pantai Tanjung Tinggi",
  "Pulau Lengkuas",
  "Pantai Tanjung",
];
const lokasiDestinasi = [
  "Sungailiat, Bangka",
  "Sungailiat, Bangka",
  "Pangkalpinang, Bangka",
  "Belitung",
  "Belitung",
  "Belitung",
];
const kategoriDestinasi = ["Pantai", "Pantai", "Budaya", "Pantai", "Pulau", "Pantai"];
const namaPaket = ["Paket Hemat 2H1M", "Paket Keluarga 3H2M", "Paket Eksplor 4H3M"];
const durasiPaket = [2, 3, 4];
const hargaPaket = [750000, 1250000, 2100000];
const kuotaPaket = [15, 12, 8];
const namaTambahan = ["Upgrade hotel", "Dokumentasi foto-video", "Asuransi perjalanan"];
const hargaTambahan = [200000, 300000, 50000];
const tipeTambahan = ["perOrang", "sekali", "perOrang"];

// EDIT 07 • File gambar di assets/images. Urutan mengikuti namaDestinasi.
const gambar = [
  "pantai parai tenggiri 3.jpeg",
  "matras 2.jpeg",
  "musium timah.jpeg",
  "tanjung tinggi 4.jpeg",
  "pulau lengkuas 4.jpeg",
  "danau koalin 3.jpeg",
];
const deskripsi = [
  "Lihat formasi granit di sepanjang pantai Sungailiat.",
  "Berjalan santai menyusuri hamparan pasir putih.",
  "Telusuri sejarah pertambangan timah di Bangka.",
  "Temukan celah di antara batu granit besar di tepi air.",
  "Nikmati pemandangan laut dan mercusuar dari pesisir pulau.",
  "Singgah di pantai sebelum perjalanan ke pulau-pulau kecil.",
];
// EDIT 08 • Contoh kegiatan. Pertahankan jumlah hari 2, 3, dan 4.
const kegiatan = [
  [
    "Tiba di Pangkalpinang, kunjungi Museum Timah Indonesia dan lanjut ke Sungailiat.",
    "Jelajahi Pantai Matras dan Pantai Parai Tenggiri sebelum kembali ke Pangkalpinang.",
  ],
  [
    "Tiba di Belitung dan nikmati sore di Pantai Tanjung Tinggi.",
    "Berangkat dari Tanjung Kelayang menuju Pulau Lengkuas jika cuaca mendukung.",
    "Berburu oleh-oleh di Tanjung Pandan dan kembali ke bandara.",
  ],
  [
    "Kunjungi Museum Timah Indonesia dan Pantai Matras.",
    "Nikmati Pantai Parai Tenggiri, lalu lanjutkan perjalanan ke Belitung.",
    "Jelajahi Tanjung Kelayang dan Pulau Lengkuas jika cuaca mendukung.",
    "Singgah di Pantai Tanjung Tinggi sebelum pulang.",
  ],
];

// EDIT 19 • Isi satu kali untuk footer semua halaman dan halaman Kontak.
// Masukkan nomor WhatsApp diawali 62 tanpa tanda +, spasi atau tanda hubung.
// Masukkan alamat email dan tautan HTTPS lengkap untuk akun resmi.
const nomorWA = "6281234567890";
const emailUsaha = "jelajahbabel@gmail.com";
const linkInstagram = "https://www.instagram.com/jelajahbabel/";
const linkTikTok = "https://www.tiktok.com/@jelajahbabel";
