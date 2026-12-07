// prisma/seed.js
import "dotenv/config";
import bcrypt from "bcrypt";
import { prisma } from "../src/lib/prisma.js";

const GENRE_AWAL = [
  { nama: "Action", deskripsi: "Film penuh aksi pertarungan, kejar-kejaran, dan koreografi heroik." },
  { nama: "Sci-Fi", deskripsi: "Fiksi ilmiah bertema teknologi futuristik, ruang angkasa, dan multiverse." },
  { nama: "Adventure", deskripsi: "Petualangan lintas dunia dan misi berbahaya para pahlawan." },
  { nama: "Comedy", deskripsi: "Humor segar yang memadukan komedi situasi dengan aksi superhero." },
  { nama: "Fantasy", deskripsi: "Dunia sihir, artefak mistis, dan dimensi alternatif." },
  { nama: "Drama", deskripsi: "Konflik emosional mendalam, pengorbanan, dan dinamika karakter." },
  { nama: "Thriller", deskripsi: "Ketegangan spionase, konspirasi politik, dan misteri." },
];

const FILM_AWAL = [
  {
    kodeFilm: "MCU-01",
    judul: "Iron Man",
    tahun: 2008,
    fase: "Phase One",
    sutradara: "Jon Favreau",
    durasiMenit: 126,
    sinopsis:
      "Setelah diculik di Afghanistan, industrialis jenius Tony Stark merancang baju zirah berteknologi tinggi untuk melarikan diri dan memulai perjalanannya sebagai Iron Man.",
    posterUrl: "/posters/iron-man.jpg",
    genres: ["Action", "Sci-Fi", "Adventure"],
  },
  {
    kodeFilm: "MCU-02",
    judul: "The Avengers",
    tahun: 2012,
    fase: "Phase One",
    sutradara: "Joss Whedon",
    durasiMenit: 143,
    sinopsis:
      "Nick Fury menyatukan Iron Man, Captain America, Thor, Hulk, Black Widow, dan Hawkeye untuk menghentikan Loki dan pasukan Chitauri menaklukkan Bumi.",
    posterUrl: "/posters/the-avengers.jpg",
    genres: ["Action", "Sci-Fi", "Adventure"],
  },
  {
    kodeFilm: "MCU-03",
    judul: "Captain America: The Winter Soldier",
    tahun: 2014,
    fase: "Phase Two",
    sutradara: "Anthony & Joe Russo",
    durasiMenit: 136,
    sinopsis:
      "Steve Rogers berjuang menyesuaikan diri dengan dunia modern sambil mengungkap konspirasi besar di dalam S.H.I.E.L.D. dan menghadapi pembunuh misterius Winter Soldier.",
    posterUrl: "/posters/captain-america-winter-soldier.jpg",
    genres: ["Action", "Sci-Fi", "Thriller"],
  },
  {
    kodeFilm: "MCU-04",
    judul: "Guardians of the Galaxy",
    tahun: 2014,
    fase: "Phase Two",
    sutradara: "James Gunn",
    durasiMenit: 121,
    sinopsis:
      "Sekelompok penjahat antargalaksi yang tidak terduga harus bersatu melindungi bola misterius berkekuatan dahsyat dari tangan Ronan the Accuser.",
    posterUrl: "/posters/guardians-of-the-galaxy.jpg",
    genres: ["Action", "Sci-Fi", "Adventure", "Comedy"],
  },
  {
    kodeFilm: "MCU-05",
    judul: "Doctor Strange",
    tahun: 2016,
    fase: "Phase Three",
    sutradara: "Scott Derrickson",
    durasiMenit: 115,
    sinopsis:
      "Setelah kecelakaan mobil yang menghancurkan kariernya sebagai ahli bedah saraf, Stephen Strange menemukan dunia sihir tersembunyi di Kamar-Taj.",
    posterUrl: "/posters/doctor-strange.jpg",
    genres: ["Action", "Adventure", "Fantasy"],
  },
  {
    kodeFilm: "MCU-06",
    judul: "Thor: Ragnarok",
    tahun: 2017,
    fase: "Phase Three",
    sutradara: "Taika Waititi",
    durasiMenit: 130,
    sinopsis:
      "Terpenjara di planet Sakaar tanpa palu Mjolnir, Thor harus berpacu dengan waktu untuk kembali ke Asgard dan menghentikan Hela memicu Ragnarok.",
    posterUrl: "/posters/thor-ragnarok.jpg",
    genres: ["Action", "Adventure", "Comedy", "Fantasy"],
  },
  {
    kodeFilm: "MCU-07",
    judul: "Black Panther",
    tahun: 2018,
    fase: "Phase Three",
    sutradara: "Ryan Coogler",
    durasiMenit: 134,
    sinopsis:
      "T'Challa kembali ke negara tersembunyi Wakanda untuk naik takhta sebagai raja, namun kepemimpinannya diuji oleh kemunculan Erik Killmonger.",
    posterUrl: "/posters/black-panther.jpg",
    genres: ["Action", "Sci-Fi", "Adventure", "Drama"],
  },
  {
    kodeFilm: "MCU-08",
    judul: "Avengers: Infinity War",
    tahun: 2018,
    fase: "Phase Three",
    sutradara: "Anthony & Joe Russo",
    durasiMenit: 149,
    sinopsis:
      "Para Avengers dan sekutunya dari seluruh penjuru galaksi bersatu untuk menghentikan Thanos mengumpulkan keenam Infinity Stones sebelum separuh alam semesta musnah.",
    posterUrl: "/posters/avengers-infinity-war.jpg",
    genres: ["Action", "Sci-Fi", "Adventure", "Drama"],
  },
  {
    kodeFilm: "MCU-09",
    judul: "Avengers: Endgame",
    tahun: 2019,
    fase: "Phase Three",
    sutradara: "Anthony & Joe Russo",
    durasiMenit: 181,
    sinopsis:
      "Setelah kehancuran akibat jentikan Thanos, para Avengers yang tersisa menyusun rencana perjalanan waktu demi mengembalikan semua kehidupan yang hilang.",
    posterUrl: "/posters/avengers-endgame.jpg",
    genres: ["Action", "Sci-Fi", "Adventure", "Drama"],
  },
  {
    kodeFilm: "MCU-10",
    judul: "Spider-Man: No Way Home",
    tahun: 2021,
    fase: "Phase Four",
    sutradara: "Jon Watts",
    durasiMenit: 148,
    sinopsis:
      "Saat identitas Spider-Man terbongkar ke publik, Peter Parker meminta bantuan Doctor Strange, namun mantra yang keliru justru membuka gerbang multiverse.",
    posterUrl: "/posters/spider-man-no-way-home.jpg",
    genres: ["Action", "Adventure", "Fantasy", "Drama"],
  },
];

async function main() {
  console.log("Menjalankan seed database pwl26_film...");

  // 1. Seed Users (ADMIN dan MEMBER)
  const adminHash = await bcrypt.hash("Admin123!", 10);
  const memberHash = await bcrypt.hash("Member123!", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@mcufilm.test" },
    update: {},
    create: {
      nama: "Admin Marvel Studio",
      email: "admin@mcufilm.test",
      passwordHash: adminHash,
      role: "ADMIN",
    },
  });

  const rakasya = await prisma.user.upsert({
    where: { email: "rakasya@mcufilm.test" },
    update: {},
    create: {
      nama: "Rakasya Yoga Surya Pratama",
      email: "rakasya@mcufilm.test",
      passwordHash: memberHash,
      role: "MEMBER",
    },
  });

  const budi = await prisma.user.upsert({
    where: { email: "budi@mcufilm.test" },
    update: {},
    create: {
      nama: "Budi Santoso",
      email: "budi@mcufilm.test",
      passwordHash: memberHash,
      role: "MEMBER",
    },
  });

  // 2. Seed Genres
  const genreMap = new Map();
  for (const g of GENRE_AWAL) {
    const saved = await prisma.genre.upsert({
      where: { nama: g.nama },
      update: { deskripsi: g.deskripsi },
      create: g,
    });
    genreMap.set(saved.nama, saved.id);
  }

  // 3. Seed Films + Relasi Many-to-Many (film_genres)
  const filmMap = new Map();
  for (const f of FILM_AWAL) {
    const { genres, ...filmData } = f;
    const saved = await prisma.film.upsert({
      where: { kodeFilm: filmData.kodeFilm },
      update: {
        judul: filmData.judul,
        tahun: filmData.tahun,
        fase: filmData.fase,
        sutradara: filmData.sutradara,
        durasiMenit: filmData.durasiMenit,
        sinopsis: filmData.sinopsis,
        posterUrl: filmData.posterUrl,
      },
      create: {
        ...filmData,
        genres: {
          create: genres.map((nama) => ({ genreId: genreMap.get(nama) })),
        },
      },
    });
    filmMap.set(saved.kodeFilm, saved.id);
  }

  // 4. Seed Ulasan + sinkronisasi ratingRata dan jumlahUlasan
  const ulasanAwal = [
    { userId: rakasya.id, kodeFilm: "MCU-01", rating: 9, komentar: "Film pembuka MCU yang ikonik, akting Robert Downey Jr. benar-benar sempurna sebagai Tony Stark." },
    { userId: budi.id, kodeFilm: "MCU-01", rating: 8, komentar: "Efek armor mekaniknya masih terasa keren dan realistis bahkan ditonton sekarang." },
    { userId: rakasya.id, kodeFilm: "MCU-02", rating: 9, komentar: "Momen pertama kali seluruh Avengers berkumpul di Battle of New York sangat epik!" },
    { userId: budi.id, kodeFilm: "MCU-02", rating: 9, komentar: "Kombinasi aksi dan interaksi antar karakternya sangat menghibur." },
    { userId: rakasya.id, kodeFilm: "MCU-03", rating: 9, komentar: "Nuansa spionase dan koreografi pertarungan jarak dekat terbaik di MCU." },
    { userId: budi.id, kodeFilm: "MCU-04", rating: 8, komentar: "Soundtrack klasik dan humornya membuat film ruang angkasa ini terasa segar." },
    { userId: rakasya.id, kodeFilm: "MCU-05", rating: 8, komentar: "Visual efek dimensi cermin dan dunia sihirnya sangat memukau." },
    { userId: budi.id, kodeFilm: "MCU-06", rating: 8, komentar: "Taika Waititi membawa warna baru yang penuh humor dan energi untuk Thor." },
    { userId: rakasya.id, kodeFilm: "MCU-07", rating: 8, komentar: "Desain dunia Wakanda sangat kaya budaya dan penuh makna." },
    { userId: rakasya.id, kodeFilm: "MCU-08", rating: 9, komentar: "Thanos adalah villain terbaik dengan akhir cerita paling mengejutkan." },
    { userId: rakasya.id, kodeFilm: "MCU-09", rating: 10, komentar: "Penutup Infinity Saga yang emosional, megah, dan sangat memuaskan!" },
    { userId: budi.id, kodeFilm: "MCU-09", rating: 9, komentar: "Adegan portal Avengers Assemble bikin merinding setiap kali ditonton ulang." },
    { userId: rakasya.id, kodeFilm: "MCU-10", rating: 9, komentar: "Pertemuan tiga generasi Spider-Man menjadi momen nostalgia luar biasa." },
  ];

  for (const item of ulasanAwal) {
    const filmId = filmMap.get(item.kodeFilm);
    await prisma.ulasan.upsert({
      where: { userId_filmId: { userId: item.userId, filmId } },
      update: { rating: item.rating, komentar: item.komentar },
      create: {
        userId: item.userId,
        filmId,
        rating: item.rating,
        komentar: item.komentar,
      },
    });
  }

  for (const filmId of filmMap.values()) {
    const agg = await prisma.ulasan.aggregate({
      where: { filmId },
      _avg: { rating: true },
      _count: { id: true },
    });
    await prisma.film.update({
      where: { id: filmId },
      data: {
        ratingRata: agg._avg.rating ? Number(agg._avg.rating.toFixed(1)) : 0,
        jumlahUlasan: agg._count.id,
      },
    });
  }

  // 5. Seed Watchlist
  const watchlistAwal = [
    { userId: rakasya.id, kodeFilm: "MCU-01", status: "SUDAH_TONTON", catatan: "Sudah rewatch 3 kali, tetap favorit." },
    { userId: rakasya.id, kodeFilm: "MCU-08", status: "SEDANG_TONTON", catatan: "Lagi maraton menuju Endgame." },
    { userId: rakasya.id, kodeFilm: "MCU-09", status: "INGIN_TONTON", catatan: "Tonton malam minggu bareng teman." },
    { userId: rakasya.id, kodeFilm: "MCU-10", status: "SUDAH_TONTON", catatan: "Wajib nonton versi extended juga." },
    { userId: budi.id, kodeFilm: "MCU-03", status: "INGIN_TONTON", catatan: "Rekomendasi dari Rakasya." },
  ];

  for (const w of watchlistAwal) {
    const filmId = filmMap.get(w.kodeFilm);
    await prisma.watchlist.upsert({
      where: { userId_filmId: { userId: w.userId, filmId } },
      update: { status: w.status, catatan: w.catatan },
      create: { userId: w.userId, filmId, status: w.status, catatan: w.catatan },
    });
  }

  console.log(`Seed selesai! Users: ${admin.email}, ${rakasya.email}, ${budi.email} | Films: ${filmMap.size}`);
}

main()
  .catch((err) => {
    console.error("Gagal seed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
