-- ============================================================================
-- CONTOH QUERY SQL UNTUK DEMONSTRASI & PENGUJIAN DATABASE (pwl26_film)
-- Jalankan query di bawah pada tab SQL phpMyAdmin atau MySQL CLI
-- ============================================================================

USE `pwl26_film`;

-- 1. Menampilkan seluruh daftar film beserta daftar genre (relasi Many-to-Many)
SELECT
  f.id,
  f.kode_film,
  f.judul,
  f.tahun,
  f.fase,
  f.poster_url,
  f.rating_rata,
  f.jumlah_ulasan,
  GROUP_CONCAT(g.nama ORDER BY g.nama SEPARATOR ', ') AS daftar_genre
FROM films f
LEFT JOIN film_genres fg ON fg.film_id = f.id
LEFT JOIN genres g ON g.id = fg.genre_id
GROUP BY f.id
ORDER BY f.tahun ASC, f.id ASC;

-- 2. Filter film berdasarkan genre tertentu (contoh: 'Sci-Fi')
SELECT
  f.kode_film,
  f.judul,
  f.tahun,
  f.fase,
  f.rating_rata
FROM films f
INNER JOIN film_genres fg ON fg.film_id = f.id
INNER JOIN genres g ON g.id = fg.genre_id
WHERE g.nama = 'Sci-Fi'
ORDER BY f.rating_rata DESC;

-- 3. Menampilkan detail ulasan per film beserta nama pengulas
SELECT
  f.judul AS film,
  u.nama AS pengulas,
  u.role,
  r.rating,
  r.komentar,
  r.created_at
FROM ulasan r
INNER JOIN films f ON f.id = r.film_id
INNER JOIN users u ON u.id = r.user_id
ORDER BY f.judul ASC, r.created_at DESC;

-- 4. Menampilkan watchlist pribadi milik user tertentu (contoh: rakasya@mcufilm.test)
SELECT
  u.nama AS pengguna,
  f.judul AS film,
  f.tahun,
  f.poster_url,
  w.status,
  w.catatan
FROM watchlist w
INNER JOIN users u ON u.id = w.user_id
INNER JOIN films f ON f.id = w.film_id
WHERE u.email = 'rakasya@mcufilm.test'
ORDER BY w.created_at DESC;

-- 5. Statistik jumlah film dan rata-rata rating per Fase MCU
SELECT
  fase,
  COUNT(*) AS total_film,
  ROUND(AVG(rating_rata), 2) AS rata_rata_fase,
  SUM(jumlah_ulasan) AS total_ulasan
FROM films
GROUP BY fase
ORDER BY MIN(tahun) ASC;

-- 6. Statistik jumlah film per Genre (Many-to-Many aggregation)
SELECT
  g.nama AS genre,
  COUNT(fg.film_id) AS jumlah_film
FROM genres g
LEFT JOIN film_genres fg ON fg.genre_id = g.id
GROUP BY g.id, g.nama
ORDER BY jumlah_film DESC, g.nama ASC;

-- 7. Contoh Transaksi SQL manual (menambah ulasan sekaligus memperbarui rating film)
--    Sama persis dengan logika prisma.$transaction di backend/src/services/ulasan.service.js
/*
START TRANSACTION;

INSERT INTO ulasan (user_id, film_id, rating, komentar)
VALUES (3, 10, 9, 'Aksi dan ceritanya luar biasa!');

UPDATE films
SET
  rating_rata = (SELECT ROUND(AVG(rating), 1) FROM ulasan WHERE film_id = 10),
  jumlah_ulasan = (SELECT COUNT(*) FROM ulasan WHERE film_id = 10)
WHERE id = 10;

COMMIT;
*/
