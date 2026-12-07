// src/services/watchlist.service.js
import { prisma } from "../lib/prisma.js";
import * as data from "../data/watchlist.data.js";
import { rapikanFilm } from "../data/film.data.js";
import { AppError } from "../utils/AppError.js";

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(400, "ID watchlist tidak valid", "INVALID_ID");
  }
  return id;
}

export async function daftarWatchlist(userId) {
  const rows = await data.semuaMilikUser(userId);
  const rapi = rows.map((item) => ({
    id: item.id,
    filmId: item.filmId,
    status: item.status,
    catatan: item.catatan,
    createdAt: item.createdAt,
    film: rapikanFilm(item.film),
  }));
  return { total: rapi.length, data: rapi };
}

export async function tambahWatchlist(userId, { filmId, status, catatan }) {
  const film = await prisma.film.findUnique({ where: { id: filmId } });
  if (!film) {
    throw new AppError(404, "Film tidak ditemukan", "FILM_NOT_FOUND");
  }

  const sudahAda = await data.cariByUserDanFilm(userId, filmId);
  if (sudahAda) {
    throw new AppError(409, "Film ini sudah ada di watchlist Anda", "WATCHLIST_DUPLIKAT");
  }

  return data.simpan({ userId, filmId, status, catatan });
}

export async function ubahWatchlist(rawId, userId, payload) {
  const id = parseId(rawId);
  const existing = await data.cariById(id);
  if (!existing) {
    throw new AppError(404, "Item watchlist tidak ditemukan", "WATCHLIST_NOT_FOUND");
  }
  if (existing.userId !== userId) {
    throw new AppError(403, "Anda tidak berhak mengubah watchlist milik pengguna lain", "FORBIDDEN");
  }
  return data.ubah(id, payload);
}

export async function hapusWatchlist(rawId, userId) {
  const id = parseId(rawId);
  const existing = await data.cariById(id);
  if (!existing) {
    throw new AppError(404, "Item watchlist tidak ditemukan", "WATCHLIST_NOT_FOUND");
  }
  if (existing.userId !== userId) {
    throw new AppError(403, "Anda tidak berhak menghapus watchlist milik pengguna lain", "FORBIDDEN");
  }
  await data.hapus(id);
}
