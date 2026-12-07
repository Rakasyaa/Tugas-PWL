// src/services/ulasan.service.js
import { prisma } from "../lib/prisma.js";
import * as data from "../data/ulasan.data.js";
import { AppError } from "../utils/AppError.js";

// Fungsi murni (mudah diuji unit test dengan Vitest)
export function hitungRingkasanRating(daftarRating) {
  if (!Array.isArray(daftarRating) || daftarRating.length === 0) {
    return { ratingRata: 0, jumlahUlasan: 0 };
  }
  const total = daftarRating.reduce((acc, nilai) => acc + Number(nilai), 0);
  const rata = Number((total / daftarRating.length).toFixed(1));
  return {
    ratingRata: rata,
    jumlahUlasan: daftarRating.length,
  };
}

export async function daftarUlasan(query = {}) {
  const daftar = await data.semua(query);
  return { total: daftar.length, data: daftar };
}

// TRANSAKSI: simpan/ubah ulasan di tabel `ulasan` sekaligus perbarui `rating_rata` & `jumlah_ulasan` di tabel `films`
export async function simpanUlasan(userId, { filmId, rating, komentar }) {
  return prisma.$transaction(async (tx) => {
    const film = await tx.film.findUnique({ where: { id: filmId } });
    if (!film) {
      throw new AppError(404, "Film tidak ditemukan", "FILM_NOT_FOUND");
    }

    // Langkah 1: buat atau perbarui ulasan pengguna untuk film ini
    const ulasan = await tx.ulasan.upsert({
      where: { userId_filmId: { userId, filmId } },
      update: { rating, komentar },
      create: { userId, filmId, rating, komentar },
      include: {
        user: { select: { id: true, nama: true, role: true } },
      },
    });

    // Langkah 2: hitung ulang statistik rating dan simpan ke tabel films
    const semuaRating = await tx.ulasan.findMany({
      where: { filmId },
      select: { rating: true },
    });
    const ringkasan = hitungRingkasanRating(semuaRating.map((r) => r.rating));

    await tx.film.update({
      where: { id: filmId },
      data: {
        ratingRata: ringkasan.ratingRata,
        jumlahUlasan: ringkasan.jumlahUlasan,
      },
    });

    return {
      ulasan,
      ringkasanFilm: ringkasan,
    };
  });
}

// TRANSAKSI: hapus ulasan (hanya pemilik atau ADMIN) + hitung ulang rating pada tabel `films`
export async function hapusUlasan(rawId, currentUser) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(400, "ID ulasan tidak valid", "INVALID_ID");
  }

  return prisma.$transaction(async (tx) => {
    const ulasan = await tx.ulasan.findUnique({ where: { id } });
    if (!ulasan) {
      throw new AppError(404, "Ulasan tidak ditemukan", "ULASAN_NOT_FOUND");
    }

    // Proteksi IDOR (OWASP A01): hanya pemilik ulasan atau ADMIN yang boleh menghapus
    if (ulasan.userId !== currentUser.id && currentUser.role !== "ADMIN") {
      throw new AppError(403, "Anda tidak berhak menghapus ulasan milik pengguna lain", "FORBIDDEN");
    }

    await tx.ulasan.delete({ where: { id } });

    const sisaRating = await tx.ulasan.findMany({
      where: { filmId: ulasan.filmId },
      select: { rating: true },
    });
    const ringkasan = hitungRingkasanRating(sisaRating.map((r) => r.rating));

    await tx.film.update({
      where: { id: ulasan.filmId },
      data: {
        ratingRata: ringkasan.ratingRata,
        jumlahUlasan: ringkasan.jumlahUlasan,
      },
    });

    return ringkasan;
  });
}
