// let (data atau angka variabel bisa dirubah)
// const (tidak bisa dirubah)
// Mengatur tulisan identitas kelompok di Console
// string (untuk menyimpan teks bertanda petik 2 "")
// number (menyimpan angka)
// Boolean (untuk menyimpan kondisi benar atau salah contoh true, false)
// array (menyimpan kumpulan data berurutan)
// Objek (menyimpan informasi berdasarkan properti contoh nama : bangka)
// Null (menandai nilai kosong yang disengaja)
// undefined (menandai nilai yang belum di berikan)
// Biglnt (menyimpan bilangan bulat sangat besar)
// simbol (membuat identitas unik symbol("id"))  
// fungsi for (digunakan untuk melakukan perulangan atau pmengulangi perintah berkali kali)
// if (memeriksa kondisi)
// i (penghitung perulangan)

/* == 01. IDENTITAS KELOMPOK Ditampilkan pada Console browser (F12) == */

console.log("Jelajah Babel | Kelompok 2 | PWD109 | Polman Babel");


/* == 02. FUNGSI BANTU PEMANGGILAN ELEMEN HTML Digunakan pada seluruh halaman website == */

// Mempermudah pemanggilan elemen HTML berdasarkan ID
function elemen(id) {
  return document.getElementById(id);
}


/* == 03. FORMAT MATA UANG RUPIAH Mengatur tampilan harga pada website == */

// Mengubah angka menjadi format mata uang Indonesia
// Contoh 1500000 menjadi Rp1.500.000
function rupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}


/* == 04. HALAMAN DESTINASI WISATA Mengatur kartu, gambar, nama, lokasi, deskripsi, dan filter kategori destinasi wisata == */

function renderDestinasi(filter) {

  // Menyiapkan tempat penyimpanan kode HTML kartu
  let isi = "";

  // Mengulang seluruh data destinasi wisata
  for (let i = 0; i < namaDestinasi.length; i++) {

    // Menampilkan semua destinasi atau kategori yang dipilih
    if (filter == "Semua" || kategoriDestinasi[i] == filter) {

      // Mengatur jumlah kartu dalam satu baris
      // col-md-6 = 2 kartu per baris pada layar sedang
      // col-lg-4 = 3 kartu per baris pada layar besar
      // h-100 = menyamakan tinggi kartu dalam satu baris
      isi += '<div class="col-md-6 col-lg-4"><article class="card h-100">';

      // Mengatur gambar pada kartu destinasi
      // Lokasi gambar berada di folder assets/images
      isi +=
        '<img class="card-img-top" src="assets/images/' +
        gambar[i] +
        '" alt="' +
        namaDestinasi[i] +
        '">';

      // Menampilkan label kategori wisata
      // Contoh kategori Pantai, Alam, dan Budaya
      isi += '<div class="card-body"><span class="badge">' +
        kategoriDestinasi[i] + "</span>";

      // Menampilkan nama dan lokasi destinasi wisata
      isi += "<h2>" + namaDestinasi[i] +
        "</h2><small>" + lokasiDestinasi[i] + "</small>";

      // Menampilkan deskripsi destinasi wisata
      isi += '<p class="mt-2">' + deskripsi[i] +
        "</p></div></article></div>";
    }
  }

  // Memasukkan seluruh kartu ke halaman destinasi
  elemen("kartu").innerHTML = isi;

  // Mengambil seluruh tombol kategori
  let tombol = document.getElementsByClassName("kategori");

  // Mengatur tombol kategori yang sedang aktif
  // Warna tombol aktif diatur melalui style.css
  for (let i = 0; i < tombol.length; i++) {
    tombol[i].setAttribute(
      "aria-pressed",
      tombol[i].textContent.trim() == filter
    );
  }
}


/* == 05. HALAMAN PAKET DAN ESTIMASI Mengatur tabel perbandingan paket wisata dan menentukan paket paling hemat per hari == */

function renderPerbandinganPaket() {

  // Array untuk menyimpan harga per hari
  let harian = [];

  // Menghitung harga per hari paket pertama
  // Math.round digunakan untuk membulatkan angka
  let minimum = Math.round(hargaPaket[0] / durasiPaket[0]);

  // Mengulang seluruh paket wisata
  for (let i = 0; i < namaPaket.length; i++) {

    // Rumus harga per hari
    // Harga paket dibagi durasi perjalanan
    harian[i] = Math.round(hargaPaket[i] / durasiPaket[i]);

    // Mencari paket dengan harga per hari paling murah
    if (harian[i] < minimum) {
      minimum = harian[i];
    }
  }

  // Menyiapkan isi tabel paket wisata
  let isi = "";

  // Membuat baris tabel berdasarkan jumlah paket
  for (let i = 0; i < namaPaket.length; i++) {

    // Menampilkan nama paket wisata
    isi += "<tr><td><strong>" + namaPaket[i] + "</strong>";

    // Memberikan label pada paket paling hemat
    // Edit tulisan badge di bagian ini
    if (harian[i] == minimum) {
      isi += '<br><span class="badge">Paling hemat per hari</span>';
    }

    // Menampilkan durasi dan harga paket
    isi += "</td><td>" + durasiPaket[i] +
      " hari</td><td>" + rupiah(hargaPaket[i]) + "</td>";

    // Menampilkan kuota peserta dan harga per hari
    isi += "<td>" + kuotaPaket[i] +
      " orang</td><td>" + rupiah(harian[i]) + "</td></tr>";
  }

  // Memasukkan hasil perbandingan ke tabel HTML
  elemen("tabel").innerHTML = isi;
}


/* == 06. DROPDOWN PAKET DAN LAYANAN TAMBAHAN Digunakan pada halaman Paket dan Reservasi == */

function isiPilihan() {

  // Menampilkan seluruh nama paket dalam dropdown
  for (let i = 0; i < namaPaket.length; i++) {

    elemen("pilihan").innerHTML +=
      '<option value="' + i + '">' +
      namaPaket[i] + "</option>";
  }

  // Menampilkan seluruh layanan tambahan
  for (let i = 0; i < namaTambahan.length; i++) {

    // Keterangan biaya tambahan per reservasi
    let tipe = " / reservasi";

    // Mengubah keterangan jika biaya dihitung per orang
    if (tipeTambahan[i] == "perOrang") {
      tipe = " / orang";
    }

    // Membuat checkbox atau kotak centang layanan tambahan
    // Menampilkan nama layanan, harga, dan satuan biaya
    elemen("layanan").innerHTML +=
      '<label><input type="checkbox" id="opsi' +
      i +
      '"> ' +
      namaTambahan[i] +
      " · " +
      rupiah(hargaTambahan[i]) +
      tipe +
      "</label>";
  }
}


/* == 07. ITINERARY / JADWAL KEGIATAN WISATA Mengatur kegiatan perjalanan setiap hari berdasarkan paket wisata yang dipilih == */

function tampilkanItinerary() {

  // Mengambil paket wisata yang dipilih pengguna
  let p = elemen("pilihan").value;

  // Pesan ketika pengguna belum memilih paket
  // Edit tulisan petunjuk di bagian ini
  if (p == "") {
    elemen("jadwal").textContent =
      "Pilih paket di estimator untuk melihat kegiatan setiap hari.";

    return;
  }

  // Menampilkan nama paket sebagai judul jadwal
  // <ol> digunakan untuk membuat daftar bernomor
  let isi = "<strong>" + namaPaket[p] + "</strong><ol>";

  // Mengulang kegiatan berdasarkan durasi paket
  for (let i = 0; i < durasiPaket[p]; i++) {

    // Menampilkan kegiatan wisata setiap hari
    isi += "<li>" + kegiatan[p][i] + "</li>";
  }

  // Menampilkan seluruh jadwal kegiatan di website
  elemen("jadwal").innerHTML = isi + "</ol>";
}


/* == 08. MENGHAPUS HASIL ESTIMASI SEBELUMNYA Digunakan ketika pilihan pengguna berubah == */

function hapusHasil() {

  // Mengecek keberadaan bagian hasil estimasi
  if (elemen("hasil")) {

    // Mengosongkan hasil perhitungan sebelumnya
    elemen("hasil").innerHTML = "";
  }

  // Menghapus pesan kesalahan jumlah peserta
  elemen("pesanjumlah").textContent = "";
}


/* == 09. PERUBAHAN PILIHAN PAKET DAN KUOTA Mengatur informasi maksimal peserta == */

function ubahPaket() {

  // Menghapus hasil perhitungan lama
  hapusHasil();

  // Menghapus pesan kesalahan pilihan paket
  elemen("pesanpilihan").textContent = "";

  // Mengambil paket yang sedang dipilih
  let p = elemen("pilihan").value;

  // Mengosongkan informasi batas peserta sebelumnya
  elemen("batas").textContent = "";

  // Menampilkan kuota maksimal paket wisata
  // Edit tulisan kuota di bagian ini
  if (p != "") {
    elemen("batas").textContent =
      "Kuota maksimal " + kuotaPaket[p] + " peserta.";
  }

  // Memperbarui jadwal kegiatan sesuai paket
  if (elemen("jadwal")) {
    tampilkanItinerary();
  }
}


/* == 10. VALIDASI JUMLAH PESERTA Digunakan pada halaman Paket dan Reservasi == */

function cekPeserta() {

  // Menghapus hasil estimasi lama
  hapusHasil();

  // Mengambil pilihan paket wisata
  let p = elemen("pilihan").value;

  // Mengubah input jumlah peserta menjadi tipe Number
  let n = Number(elemen("jumlah").value);

  // Memeriksa apakah paket sudah dipilih
  if (p == "") {

    // Pesan kesalahan jika paket belum dipilih
    elemen("pesanpilihan").textContent =
      "Pilih satu paket wisata.";

    return false;
  }

  // Memeriksa jumlah peserta
  // n < 1 berarti jumlah peserta kurang dari satu
  // n % 1 != 0 berarti jumlah peserta bukan bilangan bulat
  // n > kuotaPaket[p] berarti melebihi kapasitas paket
  if (n < 1 || n % 1 != 0 || n > kuotaPaket[p]) {

    // Pesan kesalahan jumlah peserta
    elemen("pesanjumlah").textContent =
      "Masukkan bilangan bulat 1 sampai " +
      kuotaPaket[p] + ".";

    return false;
  }

  // Mengembalikan nilai benar jika data sesuai
  return true;
}


/* == 11. PERHITUNGAN ESTIMASI BIAYA WISATA Mengatur rumus harga, diskon, layanan tambahan, dan total pembayaran == */

function hitungEstimasi() {

  // Menghentikan perhitungan jika data tidak valid
  if (!cekPeserta()) {
    return;
  }

  // Mengambil paket wisata yang dipilih
  let p = elemen("pilihan").value;

  // Mengambil jumlah peserta
  let n = Number(elemen("jumlah").value);

  // RUMUS BIAYA PAKET
  // Harga paket dikali jumlah peserta
  let paket = hargaPaket[p] * n;

  // ==============================
  // PENGATURAN DISKON
  // ==============================

  // Diskon awal 0% untuk peserta 1–4 orang
  let persen = 0;

  // Jika peserta 10 orang atau lebih mendapat diskon 15%
  if (n >= 10) {
    persen = 15;

  // Jika peserta 5–9 orang mendapat diskon 10%
  } else if (n >= 5) {
    persen = 10;
  }

  // RUMUS MENGHITUNG DISKON
  // Biaya paket dikali persentase dibagi 100
  let diskon = (paket * persen) / 100;

  // ==============================
  // PERHITUNGAN LAYANAN TAMBAHAN
  // ==============================

  // Nilai awal biaya tambahan
  let tambahan = 0;

  // Menyimpan rincian layanan tambahan
  let detail = "";

  // Mengatur alamat tujuan tombol reservasi
  // Membawa data paket dan jumlah peserta
  let tujuan = "reservasi.html?paket=" + p + "&jumlah=" + n;

  // Mengulang seluruh layanan tambahan
  for (let i = 0; i < namaTambahan.length; i++) {

    // Mengecek layanan yang dicentang pengguna
    if (elemen("opsi" + i).checked) {

      // Mengambil harga layanan tambahan
      let biaya = hargaTambahan[i];

      // Jika layanan dihitung per orang
      // Harga tambahan dikali jumlah peserta
      if (tipeTambahan[i] == "perOrang") {
        biaya = biaya * n;
      }

      // Menjumlahkan seluruh biaya tambahan
      tambahan += biaya;

      // Menampilkan nama dan harga layanan tambahan
      detail += namaTambahan[i] + " · " +
        rupiah(biaya) + "<br>";

      // Membawa pilihan layanan ke halaman reservasi
      tujuan += "&opsi" + i + "=1";
    }
  }

  // ==============================
  // RUMUS TOTAL PEMBAYARAN
  // ==============================

  // Total = biaya paket - diskon + biaya tambahan
  let total = paket - diskon + tambahan;


  /* == 12. TAMPILAN HASIL ESTIMASI BIAYA Mengatur isi kotak rincian pembayaran == */

  // Menampilkan nama paket dan jumlah peserta
  let isi = '<div class="rincian">' +
    namaPaket[p] + " · " + n + " peserta<hr>";

  // Menampilkan biaya paket dan jumlah diskon
  isi +=
    "Biaya paket · " +
    rupiah(paket) +
    "<br>Diskon (" +
    persen +
    "%) · −" +
    rupiah(diskon) +
    "<br>";

  // Menampilkan rincian tambahan dan total pembayaran
  isi +=
    detail +
    "Total tambahan · " +
    rupiah(tambahan) +
    "<hr><strong>Total " +
    rupiah(total) +
    "</strong></div>";

  // Mengatur tombol Lanjut Reservasi
  // Edit tulisan dan tanda panah → di bagian ini
  if (elemen("hasil")) {
    elemen("hasil").innerHTML =
      isi +
      '<a class="btn btn-primary w-100" href="' +
      tujuan +
      '">Lanjut reservasi →</a>';
  }

  // Mengembalikan rincian biaya untuk ringkasan reservasi
  return isi;
}


/* == 13. VALIDASI FORMULIR RESERVASI Mengatur persyaratan pengisian formulir dan pesan kesalahan pengguna == */

function validasiReservasi() {

  // Memeriksa paket dan jumlah peserta
  let benar = cekPeserta();

  // Mengambil data nama, email, dan nomor HP
  // trim() menghapus spasi di awal dan akhir tulisan
  let nama = elemen("nama").value.trim();
  let email = elemen("email").value.trim();
  let hp = elemen("hp").value.trim();

  // Mencari posisi simbol @ pada email
  let at = email.indexOf("@");

  // Mencari posisi titik terakhir pada email
  let titik = email.lastIndexOf(".");


  // ==============================
  // VALIDASI NAMA LENGKAP
  // ==============================

  // Nama minimal terdiri dari 3 karakter
  if (nama.length < 3) {

    // Pesan kesalahan nama
    elemen("pesannama").textContent =
      "Nama minimal 3 karakter.";

    benar = false;

  } else {

    // Menghapus pesan jika nama sudah benar
    elemen("pesannama").textContent = "";
  }


  // ==============================
  // VALIDASI ALAMAT EMAIL
  // ==============================

  // Memeriksa simbol @, titik, dan format email
  if (
    at < 1 ||
    titik <= at + 1 ||
    titik == email.length - 1 ||
    !elemen("email").validity.valid
  ) {

    // Pesan kesalahan email
    elemen("pesanemail").textContent =
      "Contoh email yang benar: nama@contoh.id";

    benar = false;

  } else {

    // Menghapus pesan jika email sudah benar
    elemen("pesanemail").textContent = "";
  }


  // ==============================
  // VALIDASI NOMOR HP / WHATSAPP
  // ==============================

  // Nilai awal menganggap semua karakter berupa angka
  let angka = true;

  // Mengecek setiap karakter nomor HP
  for (let i = 0; i < hp.length; i++) {

    // Memastikan karakter hanya angka 0 sampai 9
    if (hp[i] < "0" || hp[i] > "9") {
      angka = false;
    }
  }

  // Nomor HP harus diawali 08
  // Minimal 10 angka dan maksimal 13 angka
  if (
    !angka ||
    hp.slice(0, 2) != "08" ||
    hp.length < 10 ||
    hp.length > 13
  ) {

    // Pesan kesalahan nomor HP
    elemen("pesanhp").textContent =
      "Gunakan 10–13 angka, diawali 08.";

    benar = false;

  } else {

    // Menghapus pesan jika nomor HP sudah benar
    elemen("pesanhp").textContent = "";
  }


  // ==============================
  // VALIDASI TANGGAL KEBERANGKATAN
  // ==============================

  // Memeriksa apakah tanggal sudah dipilih
  if (elemen("tanggal").value == "") {

    // Pesan kesalahan tanggal
    elemen("pesantanggal").textContent =
      "Pilih tanggal berangkat.";

    benar = false;

  } else {

    elemen("pesantanggal").textContent = "";
  }


  // ==============================
  // VALIDASI CHECKBOX PERSETUJUAN
  // ==============================

  // Memastikan persetujuan sudah dicentang
  if (!elemen("setuju").checked) {

    // Pesan kesalahan persetujuan
    elemen("pesansetuju").textContent =
      "Centang persetujuan terlebih dahulu.";

    benar = false;

  } else {

    elemen("pesansetuju").textContent = "";
  }


  // Jika seluruh data sudah benar
  // Tampilkan pop-up ringkasan reservasi
  if (benar) {
    tampilkanRingkasan();
  }
}


/* == 14. POP-UP / MODAL RINGKASAN RESERVASI Mengatur tampilan hasil pengisian formulir == */

function tampilkanRingkasan() {

  // Menampilkan identitas pelanggan
  // \n digunakan untuk membuat baris baru
  elemen("identitas").textContent =

    // Menampilkan nama pelanggan
    elemen("nama").value +

    "\n" +

    // Menampilkan email pelanggan
    elemen("email").value +

    " · " +

    // Menampilkan nomor HP pelanggan
    elemen("hp").value +

    // Menampilkan tanggal keberangkatan
    "\nBerangkat " +
    elemen("tanggal").value +

    // Menampilkan catatan tambahan pelanggan
    // Jika kosong akan menampilkan tanda strip
    "\nCatatan: " +
    (elemen("catatan").value || "–");

  // Menampilkan rincian biaya reservasi
  elemen("biaya").innerHTML = hitungEstimasi();

  // Menampilkan pop-up menggunakan Bootstrap Modal
  bootstrap.Modal.getOrCreateInstance(
    elemen("ringkas")
  ).show();
}


/* == 15. TOMBOL RESET FORMULIR RESERVASI Mengembalikan formulir ke kondisi awal == */

function resetReservasi() {

  // Mengembalikan seluruh input ke nilai awal
  elemen("formulir").reset();

  // Mengambil seluruh pesan kesalahan
  let pesan = document.getElementsByClassName("text-danger");

  // Menghapus seluruh tulisan pesan kesalahan
  for (let i = 0; i < pesan.length; i++) {
    pesan[i].textContent = "";
  }

  // Menghapus identitas pelanggan
  elemen("identitas").textContent = "";

  // Menghapus rincian biaya
  elemen("biaya").textContent = "";

  // Memperbarui pilihan paket dan informasi kuota
  ubahPaket();
}


/* == 16. PENGISIAN OTOMATIS HALAMAN RESERVASI Mengambil pilihan dari halaman Paket dan Estimasi == */

function bacaPilihan() {

  // Membaca data yang terdapat pada alamat URL
  // Contoh reservasi.html?paket=0&jumlah=5
  let data = new URLSearchParams(window.location.search);

  // Memeriksa apakah URL memiliki data paket
  if (data.has("paket")) {

    // Mengisi pilihan paket secara otomatis
    elemen("pilihan").value = data.get("paket");

    // Mengisi jumlah peserta secara otomatis
    elemen("jumlah").value = data.get("jumlah");

    // Mengisi layanan tambahan secara otomatis
    for (let i = 0; i < namaTambahan.length; i++) {

      // Mencentang kembali layanan yang sebelumnya dipilih
      elemen("opsi" + i).checked =
        data.get("opsi" + i) == "1";
    }
  }
}


/* == 17. MENJALANKAN FUNGSI SESUAI HALAMAN WEBSITE Menjalankan fitur ketika halaman dibuka == */

// HALAMAN DESTINASI
// Menampilkan semua destinasi ketika pertama dibuka
if (elemen("kartu")) {
  renderDestinasi("Semua");
}

// HALAMAN PAKET DAN ESTIMASI
// Menampilkan tabel perbandingan paket wisata
if (elemen("tabel")) {
  renderPerbandinganPaket();
}

// HALAMAN PAKET DAN RESERVASI
// Menampilkan pilihan paket dan layanan tambahan
if (elemen("pilihan")) {

  isiPilihan();

  // Jika terdapat formulir reservasi
  // Baca pilihan yang dikirim dari halaman paket
  if (elemen("formulir")) {
    bacaPilihan();
  }

  // Memperbarui kuota dan jadwal paket
  ubahPaket();
}


/* == 18. HALAMAN BERANDA / CAROUSEL Mengatur sumber foto slide pada halaman beranda == */

function fotoBeranda() {

  // Mengambil seluruh elemen dengan atribut data-foto
  let foto = document.querySelectorAll("[data-foto]");

  // Mengulang seluruh foto beranda
  for (let i = 0; i < foto.length; i++) {

    // Mengambil nomor indeks foto dari HTML
    // Nomor indeks dimulai dari 0
    let nomor = foto[i].getAttribute("data-foto");

    // Mengatur lokasi dan nama file gambar beranda
    // Nama gambar diambil dari array gambar
    foto[i].src = "assets/images/" + gambar[nomor];
  }
}


/* == 19. HALAMAN KONTAK DAN FOOTER Mengatur tautan nomor WhatsApp dan email == */

function isiKontak(kelas, teks, tujuan) {

  // Mengambil elemen berdasarkan nama class HTML
  let tempat = document.getElementsByClassName(kelas);

  // Mengulang seluruh tempat kontak ditampilkan
  for (let i = 0; i < tempat.length; i++) {

    // Membuat tautan jika data kontak tersedia
    if (teks != "") {

      // Membuat elemen link <a>
      let tautan = document.createElement("a");

      // Mengatur alamat tujuan ketika link diklik
      tautan.href = tujuan;

      // Mengatur tulisan yang ditampilkan
      tautan.textContent = teks;

      // Menghapus tulisan sebelumnya
      tempat[i].textContent = "";

      // Memasukkan tautan ke halaman website
      tempat[i].appendChild(tautan);
    }
  }
}


/* == 20. MEDIA SOSIAL FOOTER Mengatur fungsi klik ikon Instagram dan TikTok == */

function mediaSosial(id, url) {

  // Memastikan alamat media sosial diawali https://
  if (url.startsWith("https://")) {

    // Mengambil ikon media sosial berdasarkan ID
    let ikon = elemen(id);

    // Membuat elemen tautan
    let tautan = document.createElement("a");

    // Mengatur alamat tujuan media sosial
    tautan.href = url;

    // Memberikan keterangan untuk pembaca layar
    tautan.setAttribute("aria-label", id);

    // Mempertahankan tampilan gambar ikon
    tautan.innerHTML = ikon.innerHTML;

    // Mengubah pembungkus ikon menjadi link yang bisa diklik
    ikon.replaceWith(tautan);
  }
}


/* == 21. PEMANGGILAN FUNGSI BERANDA DAN FOOTER Mengaktifkan foto, kontak, dan media sosial == */

// Menjalankan fungsi gambar beranda
fotoBeranda();

// Mengaktifkan tautan WhatsApp
// Ubah data nomorWA untuk mengganti nomor WhatsApp
isiKontak("nomor-wa", nomorWA, "https://wa.me/" + nomorWA);

// Mengaktifkan tautan email
// Ubah data emailUsaha untuk mengganti alamat email
isiKontak("alamat-email", emailUsaha, "mailto:" + emailUsaha);

// Mengaktifkan tautan Instagram
// Ubah data linkInstagram untuk mengganti akun
mediaSosial("instagram", linkInstagram);

// Mengaktifkan tautan TikTok
// Ubah data linkTikTok untuk mengganti akun
mediaSosial("tiktok", linkTikTok);