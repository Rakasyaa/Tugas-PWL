# Laporan Proyek Akhir EAS — MCU Film Catalog (Full-Stack)

> **Catatan:** Simpan/export dokumen ini ke PDF dengan nama `docs/Laporan-pwl26-film.pdf` setelah melengkapi URL rilis publik (Vercel/Railway) dan screenshot aplikasi yang berjalan di komputer Anda.

---

## 1. Sampul
- **Judul Proyek:** MCU Film Catalog — Aplikasi Web Full-Stack Katalog, Ulasan, dan Watchlist Film Marvel Cinematic Universe
- **Mata Kuliah:** Pemrograman Web Lanjut (PWL) — Evaluasi Akhir Semester (EAS)
- **Program Studi:** Teknik Informatika, Universitas Mataram (2026)
- **Penyusun:** Rakasya Yoga Surya Pratama (`F1D02310022`)
- **Repository GitHub:** `https://github.com/<username>/pwl26-proyek-akhir`
- **URL Aplikasi Frontend:** *(isi URL produksi Vercel/Netlify/Cloudflare Pages)*
- **URL Backend API:** *(isi URL produksi Railway/Render)*

---

## 2. Pendahuluan
### 2.1 Latar Belakang
Penggemar film Marvel Cinematic Universe (MCU) sering membutuhkan satu aplikasi terpadu untuk menelusuri kronologi fase MCU, melihat poster resmi film, menyaring film berdasarkan multi-genre, membaca serta menulis ulasan penonton, sekaligus mencatat daftar film yang ingin ditonton (*watchlist*). Proyek ini mengembangkan tugas-tugas PWL sebelumnya (`T9-AUTENTIKASI` dan `T11-VUE-ROUTER`) menjadi aplikasi web full-stack terintegrasi.

### 2.2 Tujuan
1. Membangun REST API terstruktur menggunakan Express 5, Prisma ORM, dan MySQL dengan 6 tabel berelasi termasuk relasi banyak-ke-banyak dan operasi transaksi.
2. Menerapkan autentikasi JWT, otorisasi 2 role (`ADMIN` dan `MEMBER`), validasi input Joi, dan pengamanan OWASP (Helmet, CORS whitelist, Rate Limiting).
3. Membangun antarmuka Vue 3 + Vue Router yang responsif dengan tampilan poster film asli, pencarian & filter, serta penanganan state loading, kosong, dan error.

### 2.3 Role Pengguna
- **Tamu (Belum Login):** Melihat beranda, daftar film berposter, detail film, daftar genre, daftar ulasan, serta membuka halaman login/daftar.
- **MEMBER (Pengguna Terdaftar):** Seluruh akses tamu ditambah menulis/menghapus ulasan milik sendiri dan mengelola Watchlist pribadi (`INGIN_TONTON`, `SEDANG_TONTON`, `SUDAH_TONTON`).
- **ADMIN:** Seluruh akses MEMBER ditambah mengelola data Film (tambah/ubah/hapus beserta multi-genre & poster), mengelola Genre, dan moderasi ulasan.

---

## 3. Rancangan Sistem
### 3.1 Diagram Arsitektur
```mermaid
flowchart LR
  Browser["Browser (Vue 3 + Vue Router)"] -->|"HTTPS JSON + Bearer JWT"| API["Express 5 REST API + Static Posters"]
  API -->|"Prisma ORM (@prisma/adapter-mariadb)"| DB[("MySQL Database (pwl26_film)")]
```

### 3.2 Entity Relationship Diagram (ERD — 6 Tabel)
```mermaid
erDiagram
  USERS ||--o{ ULASAN : menulis
  USERS ||--o{ WATCHLIST : menyimpan
  FILMS ||--o{ ULASAN : memiliki
  FILMS ||--o{ WATCHLIST : masuk_ke
  FILMS ||--o{ FILM_GENRES : memiliki
  GENRES ||--o{ FILM_GENRES : mengelompokkan

  USERS {
    int id PK
    varchar nama
    varchar email UK
    varchar password_hash
    enum role
    datetime created_at
  }
  FILMS {
    int id PK
    varchar kode_film UK
    varchar judul
    int tahun
    varchar fase
    varchar sutradara
    int durasi_menit
    text sinopsis
    varchar poster_url
    decimal rating_rata
    int jumlah_ulasan
  }
  GENRES {
    int id PK
    varchar nama UK
    varchar deskripsi
  }
  FILM_GENRES {
    int film_id PK,FK
    int genre_id PK,FK
  }
  ULASAN {
    int id PK
    int user_id FK
    int film_id FK
    int rating
    text komentar
    datetime created_at
  }
  WATCHLIST {
    int id PK
    int user_id FK
    int film_id FK
    enum status
    varchar catatan
    datetime created_at
  }
```

### 3.3 Daftar Endpoint API
| Method | Endpoint | Akses | Keterangan |
|--------|----------|-------|------------|
| GET | `/api/posters` | Publik | Daftar poster lokal di `backend/public/posters` |
| POST | `/api/auth/register` | Publik | Registrasi akun MEMBER baru |
| POST | `/api/auth/login` | Publik | Login dan mendapatkan token JWT |
| GET | `/api/auth/me` | Login | Profil user saat ini |
| GET | `/api/film` | Publik | Daftar film berposter + filter (`q`, `genreId`, `fase`, `sort`) |
| GET | `/api/film/:id` | Publik | Detail film + genre M:N + daftar ulasan |
| POST | `/api/film` | ADMIN | Transaksi tambah film + `film_genres` |
| PUT | `/api/film/:id` | ADMIN | Transaksi ubah film + sinkronisasi `film_genres` |
| DELETE | `/api/film/:id` | ADMIN | Hapus film |
| GET | `/api/genre` | Publik | Daftar genre beserta jumlah film |
| POST / PUT / DELETE | `/api/genre` | ADMIN | Kelola master genre |
| GET | `/api/ulasan` | Publik | Daftar ulasan (opsional `?filmId=`) |
| POST | `/api/ulasan` | Login | Transaksi simpan ulasan + hitung ulang `rating_rata` film |
| DELETE | `/api/ulasan/:id` | Pemilik / ADMIN | Transaksi hapus ulasan + hitung ulang `rating_rata` film |
| GET / POST / PATCH / DELETE | `/api/watchlist` | Login | Kelola watchlist milik sendiri |

---

## 4. Implementasi
Sertakan screenshot dari masing-masing halaman berikut saat aplikasi berjalan:
1. **Beranda (`/`)**: Hero 3 poster film MCU dan daftar film unggulan.
2. **Daftar Film (`/film`)**: Grid kartu poster 10 film MCU dengan pencarian, filter genre, filter fase, dan sortir.
3. **Detail Film (`/film/:id`)**: Poster besar, metadata, tombol Watchlist, daftar ulasan, dan form tambah ulasan.
4. **Daftar Genre (`/genre`)**: Kartu kategori genre dan form tambah genre (untuk ADMIN).
5. **Watchlist Saya (`/watchlist`)**: Halaman terproteksi login untuk memperbarui status tonton dan catatan.
6. **Kelola Film Admin (`/admin/film`)**: Halaman khusus ADMIN untuk CRUD film dengan pratinjau poster & pilihan multi-genre.
7. **Login (`/login`) & Daftar (`/register`)**: Form autentikasi dengan validasi klien & server.
8. **Tentang (`/tentang`)**: Ringkasan identitas dan arsitektur aplikasi.

---

## 5. Pengujian dan CI
- **Pengujian Unit (`backend/tests/ulasan.unit.test.js`):** Menguji fungsi murni `hitungRingkasanRating` dan validasi Joi (`skemaFilm`, `skemaRegister`).
- **Uji Regresi Keamanan (`backend/tests/security.regression.test.js`):** Menguji header Helmet, penolakan tanpa token (401), token palsu (401), pencegahan eskalasi role MEMBER ke endpoint ADMIN (403), penolakan origin CORS ilegal (403), dan 404 seragam.
- **Pipeline CI (`.github/workflows/ci.yml`):** Otomatis menjalankan `npm test` backend dan `npm run build` frontend di setiap push/PR ke `main`.

---

## 6. Rilis dan Evaluasi Kualitas
- **URL Aplikasi:** *(isi setelah rilis)*
- **Konfigurasi Environment:** Seluruh kredensial (`DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN`, `VITE_API_URL`) dipisahkan ke environment variable dan tidak di-commit ke GitHub.
- **Kualitas & Aksesibilitas:** Gambar poster menggunakan `aspect-ratio: 2/3` untuk mencegah pergeseran tata letak (CLS rendah), lazy loading pada kartu film, `alt` deskriptif di seluruh poster, `focus-visible`, dan kontras warna teks tinggi pada latar gelap.

---

## 7. Pembagian Tugas
| Anggota | NIM | Kontribusi |
|---------|-----|------------|
| Rakasya Yoga Surya Pratama | F1D02310022 | Database SQL/Prisma, Backend API + Transaksi + Keamanan, Frontend Vue 3 (10 halaman), Pengujian & Dokumentasi |

---

## 8. Deklarasi Penggunaan AI
Penggunaan AI sebagai alat bantu belajar dan pengembangan meliputi penyusunan kerangka awal kode backend/frontend, skrip pengunduhan poster film MCU, file SQL seed & query, serta kerangka pengujian Vitest/Supertest. Seluruh hasil telah diperiksa, dijalankan pengujiannya (`npm test`, `npm run build`), dan dipahami secara menyeluruh oleh penyusun.

---

## 9. Kesimpulan dan Kendala
Aplikasi full-stack MCU Film Catalog berhasil mengintegrasikan seluruh materi PWL mulai dari REST API, Prisma ORM, transaksi, autentikasi JWT, otorisasi berbasis role, keamanan OWASP, hingga frontend Vue 3 berposter. Rencana pengembangan selanjutnya meliputi fitur upload poster langsung ke object storage (S3/Cloudinary) dan halaman profil statistik tontonan.
