# Favorites — logo game dan profil artis

Ganti “Coming soon” di `/favorites` dengan koleksi pribadi yang mengikuti ukuran teks dan jarak halaman Uses dan Projects. Gunakan ruang kosong untuk memisahkan konten, tanpa bingkai atau garis pemisah, termasuk garis titik-titik di akhir halaman Favorites.

## Pendekatan

- **Flexbox tanpa bingkai (pilihan pengguna):** tampilkan logo game saja dan gunakan foto beserta teks untuk artis. Logo dapat mengikuti proporsi aslinya dan berpindah baris saat ruang terbatas.
- **Grid seperti Uses:** membuat ukuran sel seragam, tetapi menambahkan garis dan label yang tidak diinginkan.
- **Daftar seperti Projects:** cocok untuk profil artis, tetapi menambah teks dan tinggi halaman jika digunakan juga untuk setiap game.

## Tata letak yang diusulkan

```text
Favorites
A few games and artists I love.

Games
[logo]      [logo]      [logo]

Artists
[foto]   XXXTENTACION
         Deskripsi singkat artis
```

- **Games:** susun `dying.webp`, `ori.webp`, dan `roblox.webp` dari `public/images/favorites/` dengan `flex flex-wrap items-center`. Sejajarkan ke kiri. Gunakan `next/image` dengan `object-contain` dan sesuaikan ukuran visual tiap logo karena ruang transparannya berbeda. Nama game hanya ada di `alt`: Dying Light, Ori and the Will of the Wisps, dan Roblox.
- **Artists:** tempatkan `jahseh.webp` di kiri, nama dan deskripsi di kanan dengan `flex items-start gap-4`. Izinkan teks membungkus tanpa dipotong. Usulan teks awal: **XXXTENTACION** — “Jahseh Onfroy was an American artist whose music blended rap, rock, and R&B.” Pemilik situs dapat mengganti nama dan deskripsi langsung di halaman.

## Tipografi dan jarak

| Elemen            | Kelas acuan                                 | Sumber      |
| ----------------- | ------------------------------------------- | ----------- |
| Judul halaman     | `text-[28px] font-[490] tracking-[-2px]`    | Favorites   |
| Pengantar         | `text-sm md:text-base`                      | Uses        |
| Games dan Artists | `text-[21.5px] font-[640] tracking-tighter` | Uses        |
| Nama artis        | `font-semibold` dengan ukuran bawaan        | ProjectCard |
| Deskripsi artis   | `text-xs font-[380] md:text-sm`             | ProjectCard |

## Urutan pengerjaan dan pemeriksaan

1. Di `app/(site)/favorites/page.tsx`, gunakan `PageTransition`, `main#main-content`, dan `MaxWidthWrapper` yang sudah ada. Terapkan `space-y-6.5 pt-28 pb-10`, `space-y-4` untuk pengantar, dan `space-y-5` untuk isi tiap bagian. Hapus `<hr>` lokal beserta impor yang tidak lagi dipakai.
2. Tampilkan kedua bagian dengan `h2` dan nama artis dengan `h3`. Simpan daftar tiga logo dan satu profil langsung di halaman. Gunakan aset asli tanpa mengubah berkasnya.
3. Bandingkan ukuran teks dengan Uses dan Projects pada lebar 320, 767, 768, dan 1440 px. Pastikan logo tetap utuh dan terbaca di tema terang maupun gelap, nama game tidak muncul sebagai label, teks artis tidak terpotong, dan halaman tidak bergulir horizontal.
4. Setelah implementasi, jalankan `bunx tsc --noEmit`, `bun run lint`, dan `bun test`.
