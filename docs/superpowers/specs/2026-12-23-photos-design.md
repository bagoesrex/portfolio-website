# Photos — galeri masonry

**Pilihan pengguna, 23 Desember 2026:** gunakan Masonry Grid untuk `/photos`. Tampilkan foto horizontal dan vertikal secara utuh, dengan pratinjau buram saat pertama dimuat. Saat pengunjung kembali dari halaman lain, foto yang masih tersimpan di cache harus langsung terlihat tanpa mengunduh ulang data gambar.

## Pendekatan

Masonry mengikuti rasio foto asli. Alternatif Bento Grid memberi kontrol lebih besar atas posisi foto, tetapi dapat memotong gambar. Untuk lebar situs 670 px, usulannya dua kolom CSS dengan jarak 12 px dan satu kolom di bawah 480 px. Foto mengalir dari atas ke bawah lalu ke kolom berikutnya, mengikuti urutan baca dokumen. Hindari pemisahan foto antar kolom dan pengukuran ulang dengan JavaScript.

## Tahap pertama: pengolahan foto

1. Sediakan `bun run optimize:photos` melalui `scripts/optimize-photos.mjs` dengan Sharp sebagai dependensi langsung untuk pengembangan. Sumber awal ada di `public/images/photos/`: 19 berkas, 46,6 MB. Beberapa nama seperti `1.webp` sudah ada. Satu berkas berekstensi `.png` sebenarnya berformat WebP. Baca metadata dari isi berkas dan urutkan nama secara natural dengan pembanding numerik yang konsisten.
2. Simpan salinan asli yang diverifikasi di folder lokal di luar `public/` yang diabaikan Git. Gunakan arsip itu untuk proses berikutnya. Tulis hasil ke folder sementara terpisah. Jangan menimpa sumber, menghapus berkas tak dikenal, atau memublikasikan hasil parsial jika proses gagal.
3. Terapkan orientasi EXIF sebelum mengukur dimensi, pertahankan rasio, dan jangan memperbesar foto kecil. Mulai dengan sisi terpanjang maksimum 1.600 px. Turunkan kualitas WebP bertahap lalu resolusi bila perlu, selalu dari sumber asli. Targetkan kurang dari 300.000 byte per foto. Laporkan ukuran akhir dan setiap pengecualian untuk ditinjau. Hilangkan metadata lokasi dari hasil publik.
4. Setelah validasi, gunakan `1.webp` sampai `19.webp` di `public/images/photos/`. Buat daftar impor statis untuk `next/image` agar Next.js menyediakan dimensi, pratinjau blur, dan URL berversi berdasarkan isi. Catat pemetaan nama sumber ke nomor secara lokal. Menjalankan ulang dengan sumber yang sama harus menghasilkan pemetaan yang sama dan tidak mengompresi ulang hasil sebelumnya.

## Halaman dan navigasi

- Ikuti `app/(site)/projects/page.tsx`: `PageTransition`, `main#main-content`, `MaxWidthWrapper`, `pt-28`, judul **Photos** 28 px, deskripsi pendek berbahasa Inggris, jarak antarbagiannya, serta garis pemisah di atas footer. Beri teks alternatif deskriptif sesuai isi tiap foto.
- Tambahkan Photos setelah Uses melalui `config/navigation.ts`. Pertahankan indikator aktif dan fokus keyboard. Sesuaikan padding horizontal tautan di layar kecil agar kelima menu muat mulai 320 px. Tambahkan metadata, canonical, Open Graph, dan entri sitemap.
- Gunakan `next/image` dengan `sizes` sesuai lebar kolom, tinggi otomatis, dan ruang yang sudah dialokasikan dari dimensi foto. Muat foto teratas yang langsung terlihat lebih awal dan gunakan lazy loading untuk sisanya. Pratinjau diganti segera setelah gambar siap, tanpa jeda buatan.
- Gunakan cache HTTP browser untuk URL gambar yang sama. Jika perpindahan rute memunculkan ulang blur, catat hanya URL yang berhasil dimuat dalam memori sesi tab dan lewati placeholder untuk URL tersebut saat kembali. Jangan menyimpan salinan biner di penyimpanan aplikasi. Foto baru, varian ukuran berbeda, atau cache yang dibersihkan dapat memerlukan unduhan baru.

## Kriteria penerimaan

- Periksa 19 keluaran WebP, nomor berurutan, batas ukuran, orientasi, keamanan sumber saat gagal, dan hasil proses ulang.
- Uji tampilan pada 320, 390, 768, dan 1.440 px. Foto tidak terpotong, layout stabil saat loading, dan header tidak meluber. Sertakan `/photos` dalam pemeriksaan aksesibilitas halaman yang ada.
- Pada build produksi, uji koneksi lambat dengan cache kosong untuk melihat pratinjau. Dengan cache aktif dan viewport tetap, lakukan Photos → Projects → Photos lewat header dan tombol Back. Pastikan foto yang sudah dimuat tidak kembali buram atau mentransfer ulang isi gambar. Periksa juga bahwa perubahan isi foto menghasilkan URL baru.
- Jalankan tes Bun, pemeriksaan tipe, lint, dan build sebelum menyatakan implementasi selesai.
