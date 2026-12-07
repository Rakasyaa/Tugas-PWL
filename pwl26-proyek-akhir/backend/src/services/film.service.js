// src/services/film.service.js
import { prisma } from "../lib/prisma.js";
import * as data from "../data/film.data.js";
import { AppError } from "../utils/AppError.js";

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(400, "ID film tidak valid", "INVALID_ID");
  }
  return id;
}

export async function daftarFilm(query = {}) {
  const daftar = await data.semua(query);
  return {
    total: daftar.length,
    data: daftar,
  };
}

export async function detailFilm(rawId) {
  const id = parseId(rawId);
  const film = await data.cariById(id);
  if (!film) {
    throw new AppError(404, "Film tidak ditemukan", "FILM_NOT_FOUND");
  }
  return film;
}

// TRANSAKSI: simpan film + relasi Many-to-Many di tabel film_genres sekaligus
export async function buatFilm(payload) {
  const { genreIds, ...filmFields } = payload;
  const uniqueGenreIds = [...new Set(genreIds)];

  const duplikat = await data.cariByKode(filmFields.kodeFilm);
  if (duplikat) {
    throw new AppError(409, `Kode film ${filmFields.kodeFilm} sudah digunakan`, "KODE_DUPLIKAT");
  }

  const created = await prisma.$transaction(async (tx) => {
    const jumlahGenreValid = await tx.genre.count({
      where: { id: { in: uniqueGenreIds } },
    });
    if (jumlahGenreValid !== uniqueGenreIds.length) {
      throw new AppError(400, "Sebagian ID genre tidak ditemukan", "GENRE_NOT_FOUND");
    }

    return tx.film.create({
      data: {
        ...filmFields,
        genres: {
          create: uniqueGenreIds.map((genreId) => ({ genreId })),
        },
      },
      include: {
        genres: { include: { genre: true } },
      },
    });
  });

  return data.rapikanFilm(created);
}

// TRANSAKSI: ubah data film + perbarui relasi film_genres
export async function ubahFilm(rawId, payload) {
  const id = parseId(rawId);
  const { genreIds, ...filmFields } = payload;
  const uniqueGenreIds = [...new Set(genreIds)];

  const existing = await data.cariById(id);
  if (!existing) {
    throw new AppError(404, "Film tidak ditemukan", "FILM_NOT_FOUND");
  }

  if (filmFields.kodeFilm !== existing.kodeFilm) {
    const duplikat = await data.cariByKode(filmFields.kodeFilm);
    if (duplikat) {
      throw new AppError(409, `Kode film ${filmFields.kodeFilm} sudah digunakan`, "KODE_DUPLIKAT");
    }
  }

  const updated = await prisma.$transaction(async (tx) => {
    const jumlahGenreValid = await tx.genre.count({
      where: { id: { in: uniqueGenreIds } },
    });
    if (jumlahGenreValid !== uniqueGenreIds.length) {
      throw new AppError(400, "Sebagian ID genre tidak ditemukan", "GENRE_NOT_FOUND");
    }

    await tx.filmGenre.deleteMany({ where: { filmId: id } });

    return tx.film.update({
      where: { id },
      data: {
        ...filmFields,
        genres: {
          create: uniqueGenreIds.map((genreId) => ({ genreId })),
        },
      },
      include: {
        genres: { include: { genre: true } },
      },
    });
  });

  return data.rapikanFilm(updated);
}

export async function hapusFilm(rawId) {
  const id = parseId(rawId);
  const existing = await data.cariById(id);
  if (!existing) {
    throw new AppError(404, "Film tidak ditemukan", "FILM_NOT_FOUND");
  }
  await data.hapus(id);
}
