// src/data/film.data.js
import { prisma } from "../lib/prisma.js";

const INCLUDE_GENRES = {
  genres: {
    include: {
      genre: true,
    },
  },
};

export function rapikanFilm(film) {
  if (!film) return null;
  return {
    id: film.id,
    kodeFilm: film.kodeFilm,
    judul: film.judul,
    tahun: film.tahun,
    fase: film.fase,
    sutradara: film.sutradara,
    durasiMenit: film.durasiMenit,
    sinopsis: film.sinopsis,
    posterUrl: film.posterUrl,
    ratingRata: Number(film.ratingRata ?? 0),
    jumlahUlasan: film.jumlahUlasan ?? 0,
    createdAt: film.createdAt,
    genres: (film.genres ?? []).map((fg) => ({
      id: fg.genre.id,
      nama: fg.genre.nama,
    })),
    ...(film.ulasan
      ? {
          ulasan: film.ulasan.map((u) => ({
            id: u.id,
            rating: u.rating,
            komentar: u.komentar,
            createdAt: u.createdAt,
            user: u.user,
          })),
        }
      : {}),
  };
}

export async function semua({ q, genreId, fase, sort } = {}) {
  const where = {};

  if (q) {
    where.OR = [
      { judul: { contains: q } },
      { sutradara: { contains: q } },
      { kodeFilm: { contains: q } },
    ];
  }

  if (fase) {
    where.fase = fase;
  }

  if (genreId) {
    where.genres = {
      some: { genreId: Number(genreId) },
    };
  }

  const orderByMap = {
    tahun_desc: [{ tahun: "desc" }, { id: "desc" }],
    tahun_asc: [{ tahun: "asc" }, { id: "asc" }],
    rating_desc: [{ ratingRata: "desc" }, { tahun: "desc" }],
    judul_asc: [{ judul: "asc" }],
  };

  const rows = await prisma.film.findMany({
    where,
    include: INCLUDE_GENRES,
    orderBy: orderByMap[sort] ?? [{ tahun: "asc" }, { id: "asc" }],
  });

  return rows.map(rapikanFilm);
}

export async function cariById(id) {
  const row = await prisma.film.findUnique({
    where: { id },
    include: {
      ...INCLUDE_GENRES,
      ulasan: {
        include: {
          user: { select: { id: true, nama: true, role: true } },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });
  return rapikanFilm(row);
}

export function cariByKode(kodeFilm) {
  return prisma.film.findUnique({ where: { kodeFilm } });
}

export function hapus(id) {
  return prisma.film.delete({ where: { id } });
}
