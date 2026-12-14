# Portfolio — Ardhi Amin D.

Portfolio personal yang dibangun dengan Next.js App Router, React 19, Tailwind CSS 4, dan TypeScript. Tampilan dan interaksi mengikuti referensi `bryllim.com`: sidebar kiri, latar halftone, project deck, grafik GitHub, tema gelap/terang, typing test, dan tur kursor pemandu.

> Sebagian data di `src/data/` masih berupa placeholder. Ganti dengan data asli sebelum deploy.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
npm start        # menjalankan hasil build
npx tsc --noEmit # cek tipe
```

## Kustomisasi

| File | Isi |
| --- | --- |
| `src/data/site.ts` | Nama, role, tagline, URL, email, sosial, navigasi sidebar |
| `src/data/content.ts` | Statistik, project, pengalaman, stack, sertifikasi, afiliasi, tim kolaborasi, dan lain-lain |
| `src/app/globals.css` | Token warna, halftone, animasi, gaya guide cursor, dan deck |

Untuk URL produksi, set `NEXT_PUBLIC_SITE_URL` (misalnya `https://nama-kamu.com`). Nilai ini dipakai untuk metadata, JSON-LD, sitemap, robots, dan `/llms.txt`.

### Foto profil & gaze

Hero memakai placeholder inisial secara default. Untuk memakai foto asli:

```ts
// src/data/site.ts
photo: "/images/portrait.webp",
// opsional: folder berisi center.webp + n, ne, e, se, s, sw, w, nw.webp
gazeBase: "/images/gaze",
```

Jika `gazeBase` diisi, foto berganti arah mengikuti kursor dan juga dipakai oleh tur kursor. Tanpa aset tersebut, situs tetap berjalan dengan placeholder.

### Data yang perlu diganti

- Email, URL situs, dan tautan sosial di `site.ts`.
- Nama perusahaan, sekolah, dan penerbit sertifikat di `content.ts`. Penerbit yang masih kosong otomatis tidak ditampilkan.
- Entri hackathon di `content.ts`. Selama daftar kosong, statistik dan modal hackathon otomatis disembunyikan.
- Detail project, tautan app store/Play Store, dan award bila ada.
- Logo/ikon brand masih digantikan inisial monogram sampai aset asli tersedia.

## Fitur

- **Tema** — light/dark/system dengan transisi lingkaran (`View Transitions`) dan crossfade sebagai fallback.
- **Suara** — efek antarmuka WebAudio (opsional, tersimpan di `localStorage`).
- **Tur pemandu** — kursor animasi yang memperkenalkan halaman pada kunjungan pertama, bisa diputar ulang (`?tour`).
- **Overlay** — Ask (`⌘/Alt+K`) dan typing test (`⌘/Alt+J`).
- **SEO** — metadata lengkap, Open Graph/Twitter image, JSON-LD Person + WebSite, `sitemap.xml`, `robots.txt`, dan `/llms.txt`.
- **Halaman** — home, projects + detail, experience, stack, certifications, affiliations, collabs, consulting, dan 404 kustom.

## Struktur singkat

```
src/
  app/            rute App Router, metadata, sitemap, 404
  components/
    site/         chrome, overlay, tema, suara, tur, avatar
    home/         project deck, grafik GitHub
  data/           identitas & konten
  lib/            mesin suara WebAudio
```

## Catatan

- Font dimuat lewat `next/font` (Geist, Geist Mono, Source Serif 4).
- `cacheComponents` dan `partialPrefetching` aktif di `next.config.ts` sesuai Next.js 16.
- Grafik GitHub di halaman home memakai data kontribusi asli dari profil GitHub (di-cache satu hari). Bila GitHub tidak bisa diakses saat build, bagian itu diganti tautan biasa ke profil.
- Tidak ada aset pihak ketiga yang di-hotlink; avatar memakai monogram inisial sampai foto asli ditambahkan lewat `site.photo`.
