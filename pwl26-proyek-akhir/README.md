# MCU Film Catalog — Proyek Akhir EAS Pemrograman Web Lanjut (PWL)

Aplikasi web **full-stack** katalog, ulasan, dan daftar tonton (watchlist) film **Marvel Cinematic Universe (MCU)** lengkap dengan poster film lokal. Proyek ini melanjutkan dan mengintegrasikan tugas-tugas sebelumnya (`T9-AUTENTIKASI` pada backend Express + Prisma + JWT dan `T11-VUE-ROUTER` pada frontend Vue 3 bertema MCU).

---

## 1. Identitas Anggota Kelompok

| No | Nama Lengkap | NIM | Peran |
|----|--------------|-----|-------|
| 1 | Rakasya Yoga Surya Pratama | F1D02310022 | Full-Stack Developer (Backend API, Database SQL/Prisma, Frontend Vue 3) |

*(Tambahkan anggota kelompok lain jika dikerjakan berkelompok maksimal 3 orang.)*

---

## 2. Link Aplikasi (Rilis Produksi)

- **Repository GitHub:** `https://github.com/<username>/pwl26-proyek-akhir`
- **Frontend (Vercel / Netlify / Cloudflare Pages):** *(Isi setelah deploy)*
- **Backend API (Railway / Render):** *(Isi setelah deploy)*

---

## 3. Fitur Utama & Pemenuhan Ketentuan EAS

### Backend (`Express 5` + `Prisma ORM` + `MySQL`)
- **6 Tabel Database** (melebihi minimal 5 tabel): `users`, `films`, `genres`, `film_genres`, `ulasan`, `watchlist`.
- **Relasi Banyak-ke-Banyak (Many-to-Many):** `films` ↔ `genres` melalui tabel penghubung `film_genres`.
- **Transaksi Database (`prisma.$transaction`):**
  1. Menyimpan/menghapus ulasan di tabel `ulasan` sekaligus menghitung ulang & memperbarui `rating_rata` dan `jumlah_ulasan` pada tabel `films`.
  2. Menambah/mengubah data film di tabel `films` sekaligus menyinkronkan relasi genre di tabel `film_genres`.
- **Autentikasi & Otorisasi 2 Role (`ADMIN` dan `MEMBER`):** password di-hash `bcrypt`, sesi stateless `JWT`, middleware `butuhLogin` & `butuhRole('ADMIN')`, serta proteksi IDOR pada ulasan & watchlist.
- **Keamanan OWASP (Materi 10):** `helmet`, `cors` whitelist dari `.env`, `express-rate-limit`, validasi `joi`, dan `errorHandler` terpusat.
- **Poster Film Asli:** 10 poster resmi film MCU telah diunduh dan tersimpan di `backend/public/posters/` (disajikan melalui `/posters/*.jpg`) serta tersedia salinannya di `frontend/public/posters/`.

### Frontend (`Vue 3` + `Vite` + `Vue Router 4`)
- **10 Halaman Client-Side Routing** (melebihi minimal 6 halaman):
  1. `/` — Beranda (Hero poster MCU & film rating tertinggi)
  2. `/film` — Daftar Film berposter dengan pencarian, filter genre, filter fase, dan sortir
  3. `/film/:id` — Detail Film lengkap dengan poster besar, tombol Watchlist, daftar ulasan, dan form tambah/hapus ulasan
  4. `/genre` — Daftar Genre beserta jumlah film (ADMIN dapat menambah/menghapus genre)
  5. `/watchlist` — Watchlist Pribadi (**Wajib Login**) untuk ubah status tonton & catatan
  6. `/admin/film` — Panel Kelola Film (**Khusus Role ADMIN**) dengan pratinjau poster, pilihan poster lokal, dan checkbox multi-genre
  7. `/login` — Halaman Login dengan validasi & tombol isi akun demo cepat
  8. `/register` — Halaman Pendaftaran akun MEMBER dengan validasi lengkap
  9. `/tentang` — Informasi proyek & identitas penyusun
  10. `/*` — Halaman 404 Not Found
- Penanganan lengkap keadaan **loading, kosong, dan error** pada seluruh pemanggilan API.
- Tata letak **responsif** (HP & laptop) dan memperhatikan aksesibilitas (`focus-visible`, `aria-label`, kontras tinggi).

---

## 4. Contoh Akun Demo

Setelah mengimpor SQL (`database/pwl26_film.sql`) atau menjalankan `npm run seed`, akun berikut langsung dapat digunakan:

| Role | Email | Password | Hak Akses |
|------|-------|----------|-----------|
| **ADMIN** | `admin@mcufilm.test` | `Admin123!` | Kelola Film (CRUD), Kelola Genre, Ulasan, Watchlist |
| **MEMBER** | `rakasya@mcufilm.test` | `Member123!` | Lihat Film & Genre, Tulis/Hapus Ulasan sendiri, Kelola Watchlist sendiri |
| **MEMBER** | `budi@mcufilm.test` | `Member123!` | Sama seperti MEMBER |

---

## 5. Cara Instalasi & Menjalankan Secara Lokal

### Prasyarat
- Node.js v20+ (disarankan v24)
- MySQL / MariaDB (XAMPP / Laragon / MySQL Server)

### Langkah 1: Siapkan Database MySQL
Pilih salah satu dari dua cara berikut:

**Cara A — Import File SQL Langsung (phpMyAdmin / MySQL CLI):**
1. Buka phpMyAdmin atau terminal MySQL.
2. Import file `database/pwl26_film.sql`. File ini otomatis membuat database `pwl26_film`, seluruh 6 tabel beserta relasi FK, 10 film MCU, 7 genre, relasi `film_genres`, 13 ulasan, 5 watchlist, dan 3 akun demo.
3. Anda juga dapat mencoba berbagai query SELECT, JOIN M:N, GROUP BY, dan transaksi pada file `database/contoh_query.sql`.

**Cara B — Menggunakan Prisma (`db push` + `seed`):**
```bash
cd backend
cp .env.example .env
# Edit DATABASE_URL dan JWT_SECRET pada backend/.env
npm install
npx prisma generate
npx prisma db push
npm run seed
```

### Langkah 2: Jalankan Backend API
```bash
cd backend
npm install
npx prisma generate
npm run dev
```
Backend berjalan di `http://localhost:3000`. Poster film dapat diakses di `http://localhost:3000/posters/iron-man.jpg`.

### Langkah 3: Jalankan Frontend Vue
Buka terminal baru:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Frontend berjalan di `http://localhost:5173`.

### Langkah 4: Jalankan Pengujian Otomatis
```bash
cd backend
npm test
```

---

## 6. Struktur Repository

```text
pwl26-proyek-akhir/
├── README.md
├── .gitignore
├── database/
│   ├── pwl26_film.sql          # Skema 6 tabel + data awal lengkap (siap import phpMyAdmin)
│   └── contoh_query.sql        # Kumpulan query SELECT, JOIN M:N, agregasi, & transaksi
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── prisma.config.js
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── public/posters/         # 10 file poster resmi film MCU (.jpg)
│   ├── src/
│   │   ├── app.js
│   │   ├── controllers/
│   │   ├── data/
│   │   ├── lib/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── validators/
│   └── tests/                  # Unit test Vitest & uji regresi keamanan Supertest
├── frontend/
│   ├── .env.example
│   ├── package.json
│   ├── public/posters/         # Salinan lokal poster film sebagai fallback
│   ├── src/
│   │   ├── assets/style.css
│   │   ├── components/
│   │   ├── router/index.js
│   │   ├── services/api.js
│   │   ├── stores/auth.js
│   │   └── views/
│   └── e2e/film-flow.spec.js   # Skenario E2E Playwright
├── docs/
│   └── Laporan-pwl26-film.md   # Draft laporan proyek 9 bagian (export ke Laporan-pwl26-film.pdf)
└── .github/workflows/ci.yml    # Pipeline CI GitHub Actions
```

---

## 7. Pembagian Tugas

| Anggota | NIM | Tanggung Jawab |
|---------|-----|----------------|
| Rakasya Yoga Surya Pratama | F1D02310022 | Perancangan ERD & SQL (`pwl26_film.sql`), Backend REST API (Auth JWT, RBAC, Film, Genre, Ulasan transaksi, Watchlist, Keamanan OWASP), Unduh & Integrasi Poster Film, Frontend Vue 3 (10 halaman + Router Guard), Pengujian Vitest/Supertest & CI |

---

## 8. Deklarasi Penggunaan AI

AI digunakan secara transparan sebagai asisten pemrograman dan belajar dalam pengerjaan proyek ini:
- **Bagian yang dibantu AI:** Penyusunan struktur boilerplate Express + Prisma 6 tabel, pembuatan skrip unduh poster film MCU dari Wikimedia, penulisan variasi komponen halaman Vue 3 (filter, panel admin, watchlist), penyusunan file SQL seed + contoh query, serta contoh pengujian unit/regresi keamanan Vitest & Supertest.
- **Cara pemeriksaan dan verifikasi:** Seluruh endpoint, logika transaksi `prisma.$transaction`, validasi Joi, proteksi role (`butuhRole`), konfigurasi CORS/Helmet, dan tampilan halaman Vue diperiksa satu per satu secara manual, diuji menggunakan `npm test` dan `npm run build`, serta dipahami alurnya untuk persiapan demonstrasi dan wawancara kode.
