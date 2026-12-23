# Recent Favorite: stats.fm Free

**Keputusan, 23 Desember 2026:** gunakan lagu peringkat pertama dari empat minggu terakhir di [profil bagoesrex](https://stats.fm/bagoesrex). Ganti jumlah putar mingguan dengan `Top track · Last 4 weeks`. Pertahankan judul `Recent Favorite`, posisi di About, ikon Spotify, marquee artis, dan animasi piringan.

## Pendekatan

Pilih pembaruan otomatis dari stats.fm. [Last.fm mewajibkan Pro](https://support.last.fm/t/api-keys-will-require-pro-from-1st-december/121030) untuk penggunaan API ini. [Peringkat standar stats.fm](https://support.stats.fm/docs/import/faq/calculation-methods/) tersedia untuk akun Free, tetapi tidak membuktikan jumlah pemutaran. Entri manual memerlukan pemeliharaan dan tidak memenuhi kebutuhan pembaruan otomatis.

Saat diperiksa, [respons profil](https://api.stats.fm/api/v1/users/bagoesrex/top/tracks?range=weeks&limit=1) tanpa login berisi 50 entri meski `limit=1`. Peringkat pertama saat itu adalah Thunderclouds, `streams: null`. Itu contoh, bukan nilai tetap. [Tim stats.fm](https://feedback.stats.fm/p/public-api-for-statsfm-data) tidak menjanjikan API publik. Sebelum publikasi, pastikan penggunaan otomatis dan tampilan ulang diizinkan sesuai [ketentuan §7](https://stats.fm/terms). Keberhasilan permintaan tidak memastikan izin tersebut.

## Perilaku kartu

- Tampilkan hanya `position === 1`, judul, nama artis berurutan, dan sampul album. Jika sampul hilang atau tidak aman, gunakan `/images/placeholder.svg` tanpa menyembunyikan lagu.
- `View track` membuka lagu di Spotify. Tanpa ID Spotify valid, pertahankan informasi lagu dan gunakan `View profile` menuju stats.fm.
- Tanpa lagu valid atau ketika layanan gagal, tampilkan `Listening data is unavailable.` dan tautan profil jika username tersedia. Tanpa konfigurasi, jangan membuat permintaan atau tautan yang salah.
- Pertahankan navigasi keyboard, label sesuai tujuan tautan, dan preferensi pengurangan gerakan. Kegagalan musik tidak boleh menggagalkan halaman `/`.

## Batas implementasi

Gunakan pola [folder di luar `app/`](https://nextjs.org/docs/app/getting-started/project-structure#store-project-files-outside-of-app). Server Component di `components/home/` membaca sumber melalui modul `server-only` di `lib/statsfm/`, [tanpa Route Handler perantara](https://nextjs.org/docs/app/guides/backend-for-frontend#server-components). Gunakan `STATSFM_USERNAME=bagoesrex`, revalidasi 3.600 detik, timeout 5 detik, dan `Suspense` khusus kartu. Tanpa dependensi tambahan, API key, atau permintaan stats.fm di browser.

Migrasi selesai setelah perilaku normal dan cadangan terverifikasi, referensi Last.fm di aplikasi dibersihkan, serta tes, pemeriksaan tipe, lint, dan build berhasil tanpa konfigurasi Last.fm.
