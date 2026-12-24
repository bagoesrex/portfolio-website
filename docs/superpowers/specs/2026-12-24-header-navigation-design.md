# Header responsif — Menu dan More

**Pilihan pengguna, 24 Desember 2026: Opsi A.** Pertahankan akses langsung ke lima halaman di desktop. Di mobile, ringkas header menjadi satu tombol dan bantu pengunjung memilih halaman lewat ikon dan deskripsi singkat.

## Pendekatan

- **A (dipilih):** `Home  About  Projects  Uses  Photos  |  More ⌄`. Header lebih panjang, tetapi kelima halaman lama tetap bisa dibuka dengan satu klik. `More` hanya memuat Favorites dan Manifest.
- **B:** pindahkan Uses dan Photos ke More. Baris desktop lebih pendek, tetapi kedua halaman itu memerlukan satu klik tambahan.

## Tampilan dan interaksi yang diusulkan

- Gunakan tampilan mobile sebagai dasar dan `md:` sebagai satu-satunya breakpoint header. Pertahankan posisi tetap di tengah atas, efek blur, bayangan, dan tema. Ganti bentuk kapsul dengan `rounded-xl` pada wadah dan `rounded-lg` pada item.
- **Mobile (<768 px):** tampilkan hanya `Menu ⌄`. Saat ditekan, buka satu daftar di bawah tombol berisi lima halaman utama sesuai urutan desktop, lalu Favorites dan Manifest. Tidak ada submenu. Batasi lebar panel sesuai layar dan izinkan gulir vertikal bila tinggi layar terbatas.
- **Desktop (≥768 px):** letakkan garis pemisah vertikal sebelum `More ⌄` di paling kanan. Sejajarkan sisi kanan panel dengan tombol More. Sorot More saat salah satu dari dua halaman tambahan aktif.
- Kedua tombol memakai ikon `ChevronDown` yang mengarah ke atas saat terbuka. Setiap baris panel merupakan satu tautan: ikon di kiri, nama halaman di kanan atas, dan deskripsi bahasa Inggris di bawah nama. Tandai tautan aktif dengan `aria-current="page"`.
- Gunakan tombol dengan status `aria-expanded` dan tautan biasa yang bisa dijangkau dengan Tab. Tutup panel saat tombol ditekan lagi, tautan dipilih, rute berganti, pengguna mengeklik di luar, atau Escape ditekan. Escape mengembalikan fokus ke tombol. Panel tidak menggeser konten halaman.

## Gerak dan performa

**Tambahan pengguna, 24 Desember 2026:** Menu dan More harus terbuka dengan mulus dan tetap responsif. Gunakan transisi CSS pada panel sebagai satu kesatuan. Ikuti durasi transisi halaman: buka 180 ms (ease-out), tutup 120 ms (ease-in). Ubah hanya opacity dan translasi vertikal 4 px pada panel serta rotasi chevron. Ketukan berikutnya langsung membalik arah gerak. Jika `prefers-reduced-motion: reduce` aktif, ubah keadaan seketika. Ukur respons ketukan dan stabilitas tata letak pada build produksi.

## Urutan pengerjaan

1. Lengkapi `config/navigation.ts` dengan ikon Lucide, deskripsi, dan pengelompokan tautan utama serta tambahan. Gunakan data yang sama untuk kedua tampilan.
2. Tambahkan `app/(site)/favorites/page.tsx` dan `app/(site)/manifest/page.tsx`. Ikuti struktur halaman Photos untuk judul, metadata per rute, `PageTransition`, `main#main-content`, dan `MaxWidthWrapper`. Isi sementara cukup judul dan “Coming soon”.
3. Sesuaikan `components/layout/Header.tsx`. Hapus `sm:` dan `min-[390px]:`, pertahankan `#site-header` serta logika rute aktif, lalu gunakan satu pola panel untuk Menu dan More.
4. Periksa tampilan dan interaksi berikut sebelum menyelesaikan implementasi.

## Kriteria penerimaan

- Pada 320 dan 767 px, ketujuh tautan dapat dijangkau dari Menu. Pada 768 dan 1.440 px, lima tautan dan More muat dalam satu baris. Saat melewati batas `md:` dengan panel terbuka, tidak ada panel lama yang tertinggal.
- Periksa fokus keyboard, Escape, klik di luar, indikator aktif, tema terang dan gelap, serta navigasi kembali. Kedua halaman sementara dapat diakses dari menu maupun URL langsung.
- Uji buka-tutup cepat pada kedua ukuran layar: panel dan arah panah mengikuti ketukan terakhir, tanpa kedipan, pergeseran halaman, atau penundaan navigasi.
- Jalankan `bun test`, `bunx tsc --noEmit`, `bun run lint`, dan `bun run build` setelah implementasi.
