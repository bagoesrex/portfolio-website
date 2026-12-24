# Responsive Header Navigation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tampilkan tujuh tujuan di Menu mobile dan lima tautan langsung plus More di desktop, dengan panel yang cepat dan mulus.

**Architecture:** Pertahankan `NAV_ITEMS` untuk lima tautan utama. Satu tombol dan satu panel di `Header` memakai data yang sama pada kedua ukuran layar. React mengatur status buka, CSS mengatur tata letak dan gerak.

**Tech Stack:** Next.js App Router, React 19, Tailwind CSS 4, Lucide React, Bun. Gunakan dependensi yang sudah ada.

**Spec:** [Header responsif — Menu dan More](../specs/2026-12-24-header-navigation-design.md)

**Hasil pelaksanaan:** Task 1 (`ffeef25`) dan Task 2 (`87173dd`, `c977a0f`) selesai. Lulus 41 tes, pemeriksaan tipe, lint, build produksi, dan uji Chrome lokal pada 320, 390, 767, 768, serta 1.440 px. Uji tambahan mencakup Back ke URL tanpa fragmen dan buka ulang saat daftar tergulir. Pengukuran lokal menunjukkan interaksi maksimal 32 ms pada 390 px dan 24 ms pada 768 px tanpa pergeseran tata letak saat panel dibuka dan ditutup.

## Global Constraints

- Mobile sebagai dasar; hanya `md:` (48rem) untuk tampilan desktop. Pertahankan `#site-header`, posisi tetap di tengah, blur, bayangan, dan tema.
- Opsi A: `Home  About  Projects  Uses  Photos  |  More ⌄`. More berisi Favorites dan Manifest; Menu memuat ketujuh tautan tanpa submenu.
- Label dan deskripsi berbahasa Inggris. `rounded-xl` pada wadah, `rounded-lg` pada item. Gerak tidak boleh menunda navigasi.

## Review Focus

1. Ketukan kedua sebelum animasi selesai membalik arah tanpa kedipan.
2. Perubahan 767 ↔ 768 px saat terbuka tidak meninggalkan panel atau fokus tersembunyi.
3. Di layar pendek, Manifest tetap dapat dijangkau dengan sentuhan dan Tab.
4. Klik tautan aktif dan Back/Forward menutup panel meskipun header tetap terpasang.
5. Dengan reduced motion, status langsung berubah dan tautan tertutup tidak menerima fokus.

### Task 1: Siapkan tujuan dan data navigasi

**Files:** Ubah `config/navigation.ts:1-27` dan `components/layout/accessibility-semantics.test.mts:5-30`. Buat `app/(site)/favorites/page.tsx` dan `app/(site)/manifest/page.tsx`.

**Interfaces:** `NavigationItem` mempertahankan `href: string`, `label: string` dan menambah `icon: LucideIcon`, `description: string`. Ekspor `NAV_ITEMS` dan `MORE_ITEMS` dengan `as const satisfies readonly NavigationItem[]`.

- [ ] **1. Tambahkan uji kontrak.** Tambahkan dua path halaman ke loop `#main-content` yang ada. Impor `MORE_ITEMS` dan tambahkan:

```ts
test("Menu lists the five primary routes followed by both More routes", () => {
  assert.deepEqual(
    NAV_ITEMS.map((i) => i.href),
    ["/", "/about", "/projects", "/uses", "/photos"],
  );
  assert.deepEqual(
    MORE_ITEMS.map((i) => i.href),
    ["/favorites", "/manifest"],
  );
  for (const item of [...NAV_ITEMS, ...MORE_ITEMS]) {
    assert.ok(item.icon);
    assert.ok(item.description.trim());
  }
});
```

- [ ] **2. Jalankan** `bun test components/layout/accessibility-semantics.test.mts`. Harapkan kegagalan karena `MORE_ITEMS` belum diekspor.
- [ ] **3. Isi kedua daftar** sesuai kontrak. Impor ikon bernama dari `lucide-react` dengan urutan berikut:

| Halaman   | Ikon       | Deskripsi             |
| --------- | ---------- | --------------------- |
| Home      | House      | Back to the homepage  |
| About     | UserRound  | Get to know me        |
| Projects  | FolderOpen | Things I've built     |
| Uses      | Wrench     | My tools and setup    |
| Photos    | Camera     | Moments I've captured |
| Favorites | Heart      | Things I love         |
| Manifest  | ScrollText | Principles I live by  |

- [ ] **4. Buat `FavoritesPage()` dan `ManifestPage()`** sebagai ekspor default masing-masing halaman. Ikuti `app/(site)/photos/page.tsx` untuk `metadata` (judul, deskripsi, canonical dan URL Open Graph per rute), `PageTransition`, `main#main-content`, `MaxWidthWrapper`, dan pemisah. Isi hanya judul dan “Coming soon”.
- [ ] **5. Ulangi uji langkah 2.** Semua kasus lulus, termasuk urutan Uses → Photos dan sitemap Photos.
- [ ] **6. Commit** keempat berkas di atas dengan `feat: add Favorites and Manifest destinations and navigation data`.

### Task 2: Header responsif dan interaksi panel

**Files:** Ubah `components/layout/Header.tsx:3-48`. Verifikasi di browser pada `/photos`, `/favorites`, dan `/manifest`.

**Interfaces:** `Header()` tetap ekspor default tanpa props. Pakai kedua daftar Task 1, `isNavItemActive(pathname, href)` yang ada, dan satu state lokal `open: boolean` (awal `false`).

- [ ] **1. Catat kondisi awal.** Jalankan `bun run build` lalu `bun run start`. Pada `/photos` lebar 390 dan 768 px, pastikan Menu dan More belum ada. Catat median LCP tiga muat ulang dingin per ukuran dengan pengaturan jaringan dan CPU yang sama untuk perbandingan akhir. Hentikan server sebelum membangun ulang.
- [ ] **2. Susun navigasi.** Hapus `sm:` dan `min-[390px]:`. Tampilkan daftar utama dan pemisah dekoratif hanya pada `md:`. Gunakan satu `button type="button"` dengan label Menu/More bergantian via CSS, `ChevronDown` dekoratif, `aria-expanded` dan `aria-controls` ke panel. Sorot More pada rute tambahan; gunakan `aria-current="page"` hanya untuk tautan aktif.
- [ ] **3. Susun panel absolut** di bawah tombol. Pusatkan di mobile, ratakan kanan di desktop. Batasi lebar `min(20rem, 100vw - 2rem)` dan tinggi `calc(100dvh - 6rem)` dengan `overflow-y-auto`. Sembunyikan baris `NAV_ITEMS` pada `md:` di dalam panel. Buat satu `Link` per baris: ikon dekoratif kiri, label di atas deskripsi di kanan, fokus terlihat.
- [ ] **4. Hubungkan interaksi.** Toggle dengan pembaruan fungsional. Tutup saat tautan dipilih, `pathname` berubah, fokus keluar dari navigasi, klik di luar, atau Escape. Escape mengembalikan fokus ke tombol. Saat terbuka saja, dengarkan klik luar dan perubahan `matchMedia('(min-width: 48rem)')`; bersihkan listener saat menutup. Saat melewati `md:`, tutup dan pindahkan fokus dari panel ke tombol yang sama.
- [ ] **5. Terapkan transisi CSS.** Biarkan panel terpasang agar arah bisa langsung berbalik. Saat tertutup, pasang `inert`, nonaktifkan klik dan matikan prefetch tautan panel. Pada lapisan dalam, transisikan `opacity: 0 → 1` dan `transform: translateY(-4px) → translateY(0)` selama 180 ms ease-out; balik selama 120 ms ease-in. Putar chevron 0 ↔ 180° dengan durasi yang sama. Gunakan `motion-reduce:transition-none` untuk keduanya. Jangan animasikan tinggi, posisi tata letak, blur, atau tiap baris; jangan gunakan timer atau menunggu animasi untuk bernavigasi.
- [ ] **6. Jalankan** `bun test`, `bunx tsc --noEmit`, `bun run lint`, lalu `bun run build`. Harapkan semua keluar dengan kode 0 dan kedua rute baru terdaftar. Jalankan `bun run start` untuk pemeriksaan berikut.
- [ ] **7. Uji tata letak.** Pada 320×480 dan 767 px, buka Menu, gulir dan Tab sampai Manifest. Pada 768 dan 1.440 px, pastikan lima tautan dan More satu baris serta panel hanya berisi dua tujuan. Periksa kedua tema dan ubah lebar 767 ↔ 768 saat fokus di panel: panel tertutup dan fokus kembali ke tombol.
- [ ] **8. Uji interaksi.** Periksa Enter/Space, Tab, Escape, klik luar, tautan aktif, Back/Forward dan kedua URL langsung. Pastikan status aktif benar dan panel tertutup tidak menerima Tab. Emulasikan `prefers-reduced-motion: reduce`: panel dan panah langsung berganti keadaan.
- [ ] **9. Ukur performa.** Matikan emulasi reduced motion. Rekam di Chrome DevTools Performance pada kedua ukuran langkah 1. Uji buka-tutup normal lalu lima ketukan berjarak <120 ms dari keadaan tertutup. Harapkan panel terbuka, panah ke atas, respons visual pertama <200 ms per interaksi, tanpa kedipan, pergeseran konten, layout berulang tiap frame atau tugas ≥50 ms akibat animasi. Periksa frame yang terlewat. Bandingkan median LCP dengan kondisi awal; telusuri regresi berulang sebelum menerima hasil.
- [ ] **10. Commit** `components/layout/Header.tsx` dengan `feat: add responsive Menu and More navigation with reversible transitions`.
