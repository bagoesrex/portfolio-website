# Recent Favorite — stats.fm Free Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tampilkan lagu peringkat pertama empat minggu terakhir dari profil `bagoesrex` dengan label `Top track · Last 4 weeks`.

**Architecture:** `AboutSection` merender `RecentFavoriteCard` dalam `Suspense`. Server Component ini memanggil modul `server-only` yang mengambil data stats.fm dan meneruskan JSON ke parser murni. `app/(site)/page.tsx` tetap menjadi titik masuk.

**Tech Stack:** Next.js 16.3.2 App Router, React 19.2.8, TypeScript strict, Bun, `next/image`.

**Spec:** [Recent Favorite: stats.fm Free](../specs/2026-12-23-recent-favorite-statsfm-design.md)

## Global Constraints

- `STATSFM_USERNAME=bagoesrex`, `range=weeks`, `next.revalidate: 3600`, `AbortSignal.timeout(5000)`.
- Tanpa dependensi baru, API key, Route Handler, fetch stats.fm di browser, atau angka pemutaran.
- Pertahankan tata letak About, marquee, ikon Spotify, piringan, fokus keyboard, dan reduced motion.
- Gunakan fixture lokal untuk tes. Verifikasi izin penayangan ulang sebelum publikasi.

## Review Focus

1. Daftar tidak berurutan atau peringkat satu hilang: jangan promosikan lagu lain.
2. ID Spotify pertama rusak: pilih ID valid berikutnya atau arahkan ke profil.
3. Host gambar tiruan: gunakan placeholder tanpa menggugurkan lagu.
4. Username kosong, profil privat, atau timeout: halaman tetap dapat dibuka tanpa tautan rusak.
5. Judul panjang dan beberapa artis di layar sempit: tautan tetap terlihat dan dapat difokuskan.

---

### Task 1: Normalisasi satu lagu

**Files:** Buat `lib/statsfm/parse-track.ts` dan `lib/statsfm/parse-track.test.ts`.

**Interfaces:** `parseTrack(payload: unknown): RecentFavorite | null`. Ekspor tipe `RecentFavorite` dari modul yang sama dengan `name: string`, `artist: string`, `imageUrl: string | null`, `spotifyUrl: string | null`.

- [ ] **1.** Tulis tes berikut dengan `bun:test` dan impor `parseTrack` dari `./parse-track`.

```ts
const id = "4lJNen4SMTIJMahALc3DcB";
const track = {
  name: "Thunderclouds",
  artists: [{ name: "Sia" }, { name: "Diplo" }],
};
const second = { position: 2, track: { ...track, name: "Other" } };
const first = (extra: object) => ({
  position: 1,
  streams: null,
  track: { ...track, ...extra },
});

test("selects rank one and the first valid Spotify ID", () => {
  const item = first({
    externalIds: { spotify: ["../bad", id] },
    albums: [{ image: "https://i.scdn.co/image/cover" }],
  });
  expect(parseTrack({ items: [second, item] })).toEqual({
    name: "Thunderclouds",
    artist: "Sia, Diplo",
    imageUrl: "https://i.scdn.co/image/cover",
    spotifyUrl: `https://open.spotify.com/track/${id}`,
  });
});
test("never substitutes a lower rank", () => {
  for (const items of [
    [],
    [second],
    [first({ artists: [] }), second],
    [first({ name: " " })],
  ]) {
    expect(parseTrack({ items })).toBeNull();
  }
  expect(parseTrack(null)).toBeNull();
});
test("untrusted artwork and missing IDs do not hide the track", () => {
  const item = first({
    albums: [{ image: "https://i.scdn.co.invalid/image/a" }],
  });
  expect(parseTrack({ items: [item] })).toMatchObject({
    name: "Thunderclouds",
    imageUrl: null,
    spotifyUrl: null,
  });
});
```

- [ ] **2.** Jalankan `bun test lib/statsfm/parse-track.test.ts`. Tes harus gagal karena modul `parse-track` belum tersedia.
- [ ] **3.** Implementasikan `parseTrack` dengan pemeriksaan struktur dari `unknown`. Cari `position === 1`, trim judul dan nama artis, gabungkan nama valid dengan `, `. Wajib ada judul dan minimal satu artis. Jangan baca `streams`.
- [ ] **4.** Bentuk URL `https://open.spotify.com/track/{id}` hanya dari string pertama di `externalIds.spotify` yang cocok dengan `/^[A-Za-z0-9]{22}$/`. Pilih `albums[].image` HTTPS pertama yang cocok dengan host dan path `i.scdn.co/image/**` atau `is1-ssl.mzstatic.com/image/thumb/**`, tanpa kredensial, port khusus, query, atau fragmen. URL rusak menghasilkan `null` bila tidak ada alternatif valid.
- [ ] **5.** Jalankan ulang tes terfokus. Harapkan semua tes lulus, lalu commit `feat: normalize stats.fm top track`.

### Task 2: Ambil data di server

**Files:** Buat `lib/statsfm/get-recent-favorite.ts` dan `lib/statsfm/get-recent-favorite.test.ts`. Tambah `STATSFM_USERNAME=bagoesrex` di `.env.example`.

**Interfaces:** Gunakan `parseTrack` dari Task 1. Ekspor `getRecentFavorite(): Promise<{ track: RecentFavorite | null; profileUrl: string | null }>`.

- [ ] **1.** Di tes Bun, mock `server-only` sebelum impor dinamis modul. Isolasi `globalThis.fetch` dan `process.env.STATSFM_USERNAME`, lalu pulihkan setelah setiap tes. Gunakan mock baru untuk setiap tes, dengan username `bagoesrex` secara default.

```ts
test("a blank username skips the request", async () => {
  process.env.STATSFM_USERNAME = " ";
  expect(await getRecentFavorite()).toEqual({ track: null, profileUrl: null });
  expect(fetchMock).not.toHaveBeenCalled();
});
test("returns the four-week favorite with hourly revalidation", async () => {
  const track = { name: "Thunderclouds", artists: [{ name: "Sia" }] };
  fetchMock.mockResolvedValue(
    Response.json({ items: [{ position: 1, track }] }),
  );
  expect((await getRecentFavorite()).track?.name).toBe("Thunderclouds");
  expect(fetchMock).toHaveBeenCalledWith(
    "https://api.stats.fm/api/v1/users/bagoesrex/top/tracks?range=weeks",
    expect.objectContaining({
      next: { revalidate: 3600 },
      signal: expect.any(AbortSignal),
    }),
  );
});
test("upstream failures retain the profile link", async () => {
  const fallback = { track: null, profileUrl: "https://stats.fm/bagoesrex" };
  for (const status of [403, 429, 500]) {
    fetchMock.mockResolvedValueOnce(new Response(null, { status }));
    expect(await getRecentFavorite()).toEqual(fallback);
  }
  fetchMock.mockRejectedValueOnce(new DOMException("Timeout", "TimeoutError"));
  expect(await getRecentFavorite()).toEqual(fallback);
});
```

- [ ] **2.** `bun test lib/statsfm/get-recent-favorite.test.ts` harus gagal karena modul belum tersedia.
- [ ] **3.** Implementasikan `getRecentFavorite` dengan `import "server-only"`. Trim username, tolak segmen `.` dan `..`, lalu gunakan `encodeURIComponent` pada segmen username untuk kedua URL. Terapkan batas waktu dan revalidasi di atas; periksa `response.ok` sebelum parsing. Bila terjadi kesalahan jaringan, status, atau JSON, catat kategori saja di server dan kembalikan profil tanpa lagu.
- [ ] **4.** `bun test lib/statsfm` harus lulus tanpa akses jaringan. Commit `feat: fetch cached stats.fm favorite on the server`.

### Task 3: Hubungkan kartu dan pensiunkan Last.fm

**Files:** Buat `components/home/RecentFavoriteCard.tsx`. Ubah `components/home/AboutSection.tsx:38-47,112-175`, `next.config.ts`, `.env.example`. Hapus `api/lastfm.ts`, `api/lastfm-response.mts`, `api/lastfm-response.test.mts`, dan `types/lastfm.ts` setelah verifikasi pengganti.

**Interfaces:** `export default async function RecentFavoriteCard()` membaca hasil Task 2 tanpa props. `AboutSection()` kembali sinkron.

- [ ] **1.** Jalankan `bun run dev` dan buka `/`. Catat kondisi awal: kartu belum menampilkan `Top track · Last 4 weeks`.
- [ ] **2.** Tambahkan kedua pola gambar Task 1 ke `images.remotePatterns` dengan `protocol: "https"`, `port: ""`, `search: ""` dan batas path yang sama.
- [ ] **3.** Pindahkan markup dan impor khusus kartu ke Server Component baru. Ganti hitungan dengan label yang disetujui hanya saat ada lagu. Gunakan `MarqueeText`, judul terpotong secara visual, `next/image`, dan `/images/placeholder.svg` dengan `alt=""` untuk placeholder. Tanpa lagu, tampilkan `Listening data is unavailable.`
- [ ] **4.** Prioritaskan `spotifyUrl` (`View track`), lalu `profileUrl` (`View profile`); hilangkan tautan jika keduanya kosong. Sesuaikan `aria-label` dengan lagu dan Spotify atau profil stats.fm. Pertahankan `rel="noopener noreferrer"` dan fokus yang terlihat.
- [ ] **5.** Ganti kartu di `AboutSection` dengan `Suspense` khusus `RecentFavoriteCard`, fallback `aria-hidden` berukuran `min-h-35`. Hapus `loadRecentFavorite()` dan impor lama.
- [ ] **6.** Periksa `/` pada lebar 375 dan 1280 px dengan lagu multiartis berjudul panjang. Pastikan grid stabil, Tab mencapai tautan, Enter membuka tujuan yang tepat, reduced motion dihormati, dan tidak ada request ke `api.stats.fm` dari browser. Ulangi tanpa username: pesan netral, tanpa tautan, bagian About lainnya tetap tampil.
- [ ] **7.** Hapus empat file lama, pola gambar Last.fm dan contoh `LASTFM_*`. `git grep -inE 'last[.]?fm|audioscrobbler' -- app components lib api types next.config.ts .env.example` harus tanpa hasil. Jangan ubah `.env` pribadi.
- [ ] **8.** Jalankan `bun test`, `bunx tsc --noEmit`, `bun run lint`, lalu `bun run build` tanpa konfigurasi Last.fm. Masing-masing harus keluar dengan kode 0. Commit `feat: switch Recent Favorite to stats.fm Free`.
- [ ] **9.** Sebelum publikasi, konfirmasi izin sesuai spesifikasi. Setelah terkonfirmasi, set `STATSFM_USERNAME=bagoesrex` di preview dan periksa kartu terhadap peringkat aktual. Bersihkan variabel Last.fm di deployment setelah peralihan berhasil.
