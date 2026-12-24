# Manifest: Bucket List dan Learning Goals

Halaman `/manifest` menampilkan hal yang ingin dilakukan, pencapaian beserta waktunya, dan keterampilan yang ingin dipelajari. Pengunjung dapat membaca progres pribadi pemilik portofolio. Pemilik memperbarui daftar lewat data lokal seperti Uses, tanpa kontrol edit bagi pengunjung.

## Pendekatan

- **A (dipilih):** satu bingkai mengelilingi judul Bucket List, progres, dan semua item. Judul sedikit menjorok ke dalam, tetapi pembaca langsung melihat progres itu milik daftar mana.
- **B:** bingkai hanya mengelilingi baris daftar. Kedua judul bagian sejajar, tetapi progres berada di luar kelompok yang dihitung.

## Tampilan yang disetujui

1. Pertahankan `PageTransition`, `main#main-content`, `MaxWidthWrapper` (maksimum 670 px), dan pemisah bawah Manifest. Ikuti Favorites dan Uses: Inter, judul 28 px, subjudul 21,5 px, jarak bagian 26 px. Ganti “Coming soon” dengan “Things I want to do and skills I’m working on.” Sesuaikan metadata dan keterangan menu More menjadi relevan dengan tujuan pribadi dan belajar.
2. **Bucket List:** bingkai gradasi statis 4 px dari hijau mint melalui biru ke koral, sudut membulat, isi mengikuti latar tema. Di kanan judul, tampilkan bar progres dan teks seperti `2 of 5 done`. Pada layar sangat sempit, pindahkan keduanya ke baris kedua dengan angka tetap di kanan.
3. **Item:** lingkaran kosong untuk target terbuka, centang dan `Done Jan 2025` di bawah judul untuk yang selesai. Bulan selesai menjadi satu-satunya penentu status dan perhitungan progres. Foto opsional di kanan (48 px desktop, 40 px ponsel); tanpa foto, teks mendapat seluruh ruang. Gunakan pemisah titik tipis. Jika daftar kosong, tampilkan keterangan singkat tanpa bar.
4. **Learning Goals:** daftar di bawah bingkai. Ikon teknologi di kiri pada latar netral 40 × 40 px bersudut membulat seperti ikon menu More. Di kanan, judul seperti **Learn Rust** dan deskripsi singkat dengan gaya teks sekunder Favorites. Gunakan ikon yang sudah tersedia di `react-icons/si`.
5. **Pemeriksaan:** kedua tema, ponsel dan desktop, teks panjang, item dengan/tanpa foto, dan progres kosong hingga penuh. Pakai daftar semantik, progres bernama, tanggal terbaca, dan ikon dekoratif yang tidak menduplikasi judul bagi pembaca layar.

Isi mockup, foto, dan tanggal hanya contoh. Isi pribadi final ditentukan pemilik sebelum publikasi. Perubahan ini terbatas pada Manifest dan deskripsi tautannya.
