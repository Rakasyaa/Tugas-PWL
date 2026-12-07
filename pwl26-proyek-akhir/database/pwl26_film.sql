-- ============================================================================
-- DATABASE SQL: Katalog Film MCU (pwl26_film)
-- Proyek Akhir EAS - Pemrograman Web Lanjut (PWL)
-- Import file ini di phpMyAdmin atau MySQL CLI:
--   mysql -u root < database/pwl26_film.sql
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `pwl26_film`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `pwl26_film`;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `watchlist`;
DROP TABLE IF EXISTS `ulasan`;
DROP TABLE IF EXISTS `film_genres`;
DROP TABLE IF EXISTS `genres`;
DROP TABLE IF EXISTS `films`;
DROP TABLE IF EXISTS `users`;
SET FOREIGN_KEY_CHECKS = 1;

-- ----------------------------------------------------------------------------
-- 1. Tabel users (Autentikasi & Otorisasi 2 Role: ADMIN, MEMBER)
-- ----------------------------------------------------------------------------
CREATE TABLE `users` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nama` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `password_hash` VARCHAR(100) NOT NULL,
  `role` ENUM('ADMIN', 'MEMBER') NOT NULL DEFAULT 'MEMBER',
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_key` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. Tabel films (Data utama film + poster lokal + ringkasan rating)
-- ----------------------------------------------------------------------------
CREATE TABLE `films` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `kode_film` VARCHAR(20) NOT NULL,
  `judul` VARCHAR(150) NOT NULL,
  `tahun` INT NOT NULL,
  `fase` VARCHAR(50) NOT NULL,
  `sutradara` VARCHAR(100) NOT NULL,
  `durasi_menit` INT NOT NULL,
  `sinopsis` TEXT NOT NULL,
  `poster_url` VARCHAR(255) NOT NULL,
  `rating_rata` DECIMAL(3, 1) NOT NULL DEFAULT 0.0,
  `jumlah_ulasan` INT NOT NULL DEFAULT 0,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `films_kode_film_key` (`kode_film`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 3. Tabel genres (Master kategori genre film)
-- ----------------------------------------------------------------------------
CREATE TABLE `genres` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nama` VARCHAR(60) NOT NULL,
  `deskripsi` VARCHAR(255) NOT NULL DEFAULT '',
  PRIMARY KEY (`id`),
  UNIQUE KEY `genres_nama_key` (`nama`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 4. Tabel film_genres (Tabel penghubung relasi Banyak-ke-Banyak / M:N)
-- ----------------------------------------------------------------------------
CREATE TABLE `film_genres` (
  `film_id` INT NOT NULL,
  `genre_id` INT NOT NULL,
  PRIMARY KEY (`film_id`, `genre_id`),
  KEY `film_genres_genre_id_fkey` (`genre_id`),
  CONSTRAINT `film_genres_film_id_fkey` FOREIGN KEY (`film_id`) REFERENCES `films` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `film_genres_genre_id_fkey` FOREIGN KEY (`genre_id`) REFERENCES `genres` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 5. Tabel ulasan (Review & rating pengguna - melibatkan transaksi ke films)
-- ----------------------------------------------------------------------------
CREATE TABLE `ulasan` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `user_id` INT NOT NULL,
  `film_id` INT NOT NULL,
  `rating` INT NOT NULL,
  `komentar` TEXT NOT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `ulasan_user_id_film_id_key` (`user_id`, `film_id`),
  KEY `ulasan_film_id_fkey` (`film_id`),
  CONSTRAINT `ulasan_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `ulasan_film_id_fkey` FOREIGN KEY (`film_id`) REFERENCES `films` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 6. Tabel watchlist (Daftar tonton pribadi tiap pengguna)
-- ----------------------------------------------------------------------------
CREATE TABLE `watchlist` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `user_id` INT NOT NULL,
  `film_id` INT NOT NULL,
  `status` ENUM('INGIN_TONTON', 'SEDANG_TONTON', 'SUDAH_TONTON') NOT NULL DEFAULT 'INGIN_TONTON',
  `catatan` VARCHAR(255) NOT NULL DEFAULT '',
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `watchlist_user_id_film_id_key` (`user_id`, `film_id`),
  KEY `watchlist_film_id_fkey` (`film_id`),
  CONSTRAINT `watchlist_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `watchlist_film_id_fkey` FOREIGN KEY (`film_id`) REFERENCES `films` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- DATA AWAL (SEED)
-- Akun Demo:
--   ADMIN  : admin@mcufilm.test   / Admin123!
--   MEMBER : rakasya@mcufilm.test / Member123!
--   MEMBER : budi@mcufilm.test    / Member123!
-- ============================================================================

INSERT INTO `users` (`id`, `nama`, `email`, `password_hash`, `role`) VALUES
(1, 'Admin Marvel Studio', 'admin@mcufilm.test', '$2b$10$rkQWospM6PvvdQXAUANWCO/rZVofDKXZEyJVjT29Oj7x.1kjZlimO', 'ADMIN'),
(2, 'Rakasya Yoga Surya Pratama', 'rakasya@mcufilm.test', '$2b$10$S6rOz.xlpGzqSAQu7309ke6M7hZdFSrc3I2W9U2toPg2MJ/hbbFD.', 'MEMBER'),
(3, 'Budi Santoso', 'budi@mcufilm.test', '$2b$10$S6rOz.xlpGzqSAQu7309ke6M7hZdFSrc3I2W9U2toPg2MJ/hbbFD.', 'MEMBER');

INSERT INTO `genres` (`id`, `nama`, `deskripsi`) VALUES
(1, 'Action', 'Film penuh aksi pertarungan, kejar-kejaran, dan koreografi heroik.'),
(2, 'Sci-Fi', 'Fiksi ilmiah bertema teknologi futuristik, ruang angkasa, dan multiverse.'),
(3, 'Adventure', 'Petualangan lintas dunia dan misi berbahaya para pahlawan.'),
(4, 'Comedy', 'Humor segar yang memadukan komedi situasi dengan aksi superhero.'),
(5, 'Fantasy', 'Dunia sihir, artefak mistis, dan dimensi alternatif.'),
(6, 'Drama', 'Konflik emosional mendalam, pengorbanan, dan dinamika karakter.'),
(7, 'Thriller', 'Ketegangan spionase, konspirasi politik, dan misteri.');

INSERT INTO `films` (`id`, `kode_film`, `judul`, `tahun`, `fase`, `sutradara`, `durasi_menit`, `sinopsis`, `poster_url`, `rating_rata`, `jumlah_ulasan`) VALUES
(1, 'MCU-01', 'Iron Man', 2008, 'Phase One', 'Jon Favreau', 126, 'Setelah diculik di Afghanistan, industrialis jenius Tony Stark merancang baju zirah berteknologi tinggi untuk melarikan diri dan memulai perjalanannya sebagai Iron Man.', '/posters/iron-man.jpg', 8.5, 2),
(2, 'MCU-02', 'The Avengers', 2012, 'Phase One', 'Joss Whedon', 143, 'Nick Fury menyatukan Iron Man, Captain America, Thor, Hulk, Black Widow, dan Hawkeye untuk menghentikan Loki dan pasukan Chitauri menaklukkan Bumi.', '/posters/the-avengers.jpg', 9.0, 2),
(3, 'MCU-03', 'Captain America: The Winter Soldier', 2014, 'Phase Two', 'Anthony & Joe Russo', 136, 'Steve Rogers berjuang menyesuaikan diri dengan dunia modern sambil mengungkap konspirasi besar di dalam S.H.I.E.L.D. dan menghadapi pembunuh misterius Winter Soldier.', '/posters/captain-america-winter-soldier.jpg', 9.0, 1),
(4, 'MCU-04', 'Guardians of the Galaxy', 2014, 'Phase Two', 'James Gunn', 121, 'Sekelompok penjahat antargalaksi yang tidak terduga harus bersatu melindungi bola misterius berkekuatan dahsyat dari tangan Ronan the Accuser.', '/posters/guardians-of-the-galaxy.jpg', 8.0, 1),
(5, 'MCU-05', 'Doctor Strange', 2016, 'Phase Three', 'Scott Derrickson', 115, 'Setelah kecelakaan mobil yang menghancurkan kariernya sebagai ahli bedah saraf, Stephen Strange menemukan dunia sihir tersembunyi di Kamar-Taj.', '/posters/doctor-strange.jpg', 8.0, 1),
(6, 'MCU-06', 'Thor: Ragnarok', 2017, 'Phase Three', 'Taika Waititi', 130, 'Terpenjara di planet Sakaar tanpa palu Mjolnir, Thor harus berpacu dengan waktu untuk kembali ke Asgard dan menghentikan Hela memicu Ragnarok.', '/posters/thor-ragnarok.jpg', 8.0, 1),
(7, 'MCU-07', 'Black Panther', 2018, 'Phase Three', 'Ryan Coogler', 134, 'T''Challa kembali ke negara tersembunyi Wakanda untuk naik takhta sebagai raja, namun kepemimpinannya diuji oleh kemunculan Erik Killmonger.', '/posters/black-panther.jpg', 8.0, 1),
(8, 'MCU-08', 'Avengers: Infinity War', 2018, 'Phase Three', 'Anthony & Joe Russo', 149, 'Para Avengers dan sekutunya dari seluruh penjuru galaksi bersatu untuk menghentikan Thanos mengumpulkan keenam Infinity Stones sebelum separuh alam semesta musnah.', '/posters/avengers-infinity-war.jpg', 9.0, 1),
(9, 'MCU-09', 'Avengers: Endgame', 2019, 'Phase Three', 'Anthony & Joe Russo', 181, 'Setelah kehancuran akibat jentikan Thanos, para Avengers yang tersisa menyusun rencana perjalanan waktu demi mengembalikan semua kehidupan yang hilang.', '/posters/avengers-endgame.jpg', 9.5, 2),
(10, 'MCU-10', 'Spider-Man: No Way Home', 2021, 'Phase Four', 'Jon Watts', 148, 'Saat identitas Spider-Man terbongkar ke publik, Peter Parker meminta bantuan Doctor Strange, namun mantra yang keliru justru membuka gerbang multiverse.', '/posters/spider-man-no-way-home.jpg', 9.0, 1);

-- Relasi Banyak-ke-Banyak (films <-> genres)
INSERT INTO `film_genres` (`film_id`, `genre_id`) VALUES
(1, 1), (1, 2), (1, 3),
(2, 1), (2, 2), (2, 3),
(3, 1), (3, 2), (3, 7),
(4, 1), (4, 2), (4, 3), (4, 4),
(5, 1), (5, 3), (5, 5),
(6, 1), (6, 3), (6, 4), (6, 5),
(7, 1), (7, 2), (7, 3), (7, 6),
(8, 1), (8, 2), (8, 3), (8, 6),
(9, 1), (9, 2), (9, 3), (9, 6),
(10, 1), (10, 3), (10, 5), (10, 6);

-- Data Ulasan (Rating konsisten dengan rating_rata & jumlah_ulasan di tabel films)
INSERT INTO `ulasan` (`id`, `user_id`, `film_id`, `rating`, `komentar`) VALUES
(1, 2, 1, 9, 'Film pembuka MCU yang ikonik, akting Robert Downey Jr. benar-benar sempurna sebagai Tony Stark.'),
(2, 3, 1, 8, 'Efek armor mekaniknya masih terasa keren dan realistis bahkan ditonton sekarang.'),
(3, 2, 2, 9, 'Momen pertama kali seluruh Avengers berkumpul di Battle of New York sangat epik!'),
(4, 3, 2, 9, 'Kombinasi aksi dan interaksi antar karakternya sangat menghibur.'),
(5, 2, 3, 9, 'Nuansa spionase dan koreografi pertarungan jarak dekat terbaik di MCU.'),
(6, 3, 4, 8, 'Soundtrack klasik dan humornya membuat film ruang angkasa ini terasa segar.'),
(7, 2, 5, 8, 'Visual efek dimensi cermin dan dunia sihirnya sangat memukau.'),
(8, 3, 6, 8, 'Taika Waititi membawa warna baru yang penuh humor dan energi untuk Thor.'),
(9, 2, 7, 8, 'Desain dunia Wakanda sangat kaya budaya dan penuh makna.'),
(10, 2, 8, 9, 'Thanos adalah villain terbaik dengan akhir cerita paling mengejutkan.'),
(11, 2, 9, 10, 'Penutup Infinity Saga yang emosional, megah, dan sangat memuaskan!'),
(12, 3, 9, 9, 'Adegan portal Avengers Assemble bikin merinding setiap kali ditonton ulang.'),
(13, 2, 10, 9, 'Pertemuan tiga generasi Spider-Man menjadi momen nostalgia luar biasa.');

-- Data Watchlist
INSERT INTO `watchlist` (`id`, `user_id`, `film_id`, `status`, `catatan`) VALUES
(1, 2, 1, 'SUDAH_TONTON', 'Sudah rewatch 3 kali, tetap favorit.'),
(2, 2, 8, 'SEDANG_TONTON', 'Lagi maraton menuju Endgame.'),
(3, 2, 9, 'INGIN_TONTON', 'Tonton malam minggu bareng teman.'),
(4, 2, 10, 'SUDAH_TONTON', 'Wajib nonton versi extended juga.'),
(5, 3, 3, 'INGIN_TONTON', 'Rekomendasi dari Rakasya.');
