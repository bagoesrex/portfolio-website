# Favorites Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ganti “Coming soon” di `/favorites` dengan tiga logo game tanpa label dan satu profil artis tanpa bingkai atau garis pemisah.

**Architecture:** Pertahankan `FavoritesPage` sebagai Server Component. Simpan data dan markup di halaman yang sama, gunakan `next/image` untuk empat WebP lokal, dan atur responsivitas dengan Flexbox.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Bun.

**Spec:** [Desain Favorites](../specs/2026-12-24-favorites-design.md)

## Global Constraints

- Pertahankan metadata, `PageTransition`, `main#main-content`, dan `MaxWidthWrapper`. Terapkan perubahan hanya di `/favorites`.
- Gunakan teks bahasa Inggris, skala tipografi Uses dan Projects, serta aset asli tanpa mengubah berkas gambar.
- Gunakan ruang kosong sebagai pemisah. Jangan tambahkan kartu, label game, atau garis di akhir halaman.

## Review Focus

1. Layar 320 px: logo turun baris tanpa membuat halaman bergulir horizontal.
2. Ruang transparan berbeda: logo Roblox tetap seimbang dengan Dying Light dan Ori.
3. Tema terang dan gelap: tulisan pada ketiga logo tetap terbaca.
4. Pembaca layar: setiap game punya nama, sedangkan foto tidak mengulang nama artis.
5. Peralihan 767 ke 768 px: ukuran teks mengikuti halaman acuan dan deskripsi tetap terbaca penuh.

---

### Task 1: Tampilkan dan periksa koleksi Favorites

**Files:** Ubah `app/(site)/favorites/page.tsx:1-31`. Sertakan `dying.webp`, `ori.webp`, `roblox.webp`, dan `jahseh.webp` dari `public/images/favorites/`. Gunakan pemeriksaan browser berikut dan tes yang sudah ada di `components/layout/accessibility-semantics.test.mts`.

**Interfaces:** `export default function FavoritesPage()` tetap tanpa props. Di dalam modul, gunakan daftar lokal `{ src: string; alt: string; className: string }[]` untuk tiga logo; tulis satu profil langsung di JSX.

- [ ] **1. Periksa kondisi awal.** Jalankan `bun run dev`, buka `/favorites`, lalu jalankan `checkFavorites()` berikut di konsol browser. Saat ini pemeriksaan judul bagian dan gambar harus gagal karena halaman masih berisi “Coming soon”.

```js
function checkFavorites() {
  const main = document.querySelector("main#main-content");
  const headings = [...main.querySelectorAll("h1,h2,h3")].map(
    (h) => h.textContent,
  );
  console.assert(
    headings.join("|") === "Favorites|Games|Artists|XXXTENTACION",
    "Judul bagian",
  );
  const images = [...main.querySelectorAll("img")];
  console.assert(
    images.length === 4 && images.every((i) => i.naturalWidth > 0),
    "Empat gambar termuat",
  );
  console.assert(
    images.map((i) => i.alt).join("|") ===
      "Dying Light|Ori and the Will of the Wisps|Roblox|",
    "Nama aksesibel",
  );
  console.assert(
    !/Coming soon|Dying Light|Ori and the Will of the Wisps|Roblox/.test(
      main.innerText,
    ) && !main.querySelector("hr"),
    "Tanpa label atau garis",
  );
  console.assert(
    document.documentElement.scrollWidth <= innerWidth,
    "Lebar halaman",
  );
}
checkFavorites();
```

- [ ] **2. Susun halaman.** Hapus `<hr>` beserta impor `cn` dan `LAYOUT` yang tak terpakai. Gunakan `space-y-6.5 pt-28 pb-10` di wrapper, `space-y-4` di pengantar, dan `space-y-5` di setiap bagian. Pertahankan `h1`, tambahkan “A few games and artists I love.” dan dua `h2` sesuai tabel tipografi di spesifikasi.
- [ ] **3. Tampilkan Games.** Gunakan `flex flex-wrap items-center gap-6` rata kiri. Urutkan `/images/favorites/dying.webp`, `ori.webp`, `roblox.webp` sesuai teks alternatif pada pemeriksaan di atas. Gunakan `object-contain`, atur lebar tiap logo secara terpisah, dan sesuaikan kontras logo hitam pada tema gelap dengan `dark:invert` bila diperlukan.
- [ ] **4. Tampilkan Artists.** Gunakan `flex items-start gap-4`, foto `jahseh.webp` di kiri dengan `rounded-md`, `shrink-0`, dan `alt=""`. Di kanan, gunakan `h3` berisi “XXXTENTACION” dan paragraf “Jahseh Onfroy was an American artist whose music blended rap, rock, and R&B.” Gunakan `font-semibold` untuk nama dan `text-muted-foreground text-xs font-[380] md:text-sm` tanpa pemotongan untuk deskripsi.
- [ ] **5. Periksa hasil di browser.** Pada 320, 767, 768, dan 1440 px, gulir hingga foto termuat lalu ulangi pemeriksaan konsol di kedua tema. Harapkan nol kegagalan. Periksa visual: tiga logo utuh dan seimbang, tanpa garis, nama dan deskripsi terbaca penuh. Bandingkan computed styles dengan `/uses` dan `/projects`: judul 28 px, pengantar 14/16 px, judul bagian 21,5 px, nama 16 px, dan deskripsi 12/14 px sebelum/sesudah `md`.
- [ ] **6. Jalankan pemeriksaan proyek.** `bunx tsc --noEmit`, `bun run lint`, dan `bun test` masing-masing harus selesai dengan kode keluar 0.
- [ ] **7. Commit halaman dan empat aset.** Periksa `git diff --cached --stat` agar hanya halaman dan aset yang dimaksud masuk dalam `feat: show favorite games and artist profile`.
