// src/data/watchlist.data.js
import { prisma } from "../lib/prisma.js";

export function semuaMilikUser(userId) {
  return prisma.watchlist.findMany({
    where: { userId },
    include: {
      film: {
        include: {
          genres: { include: { genre: true } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

export function cariById(id) {
  return prisma.watchlist.findUnique({ where: { id } });
}

export function cariByUserDanFilm(userId, filmId) {
  return prisma.watchlist.findUnique({
    where: { userId_filmId: { userId, filmId } },
  });
}

export function simpan({ userId, filmId, status, catatan }) {
  return prisma.watchlist.create({
    data: { userId, filmId, status, catatan },
    include: {
      film: true,
    },
  });
}

export function ubah(id, { status, catatan }) {
  return prisma.watchlist.update({
    where: { id },
    data: { status, catatan },
    include: {
      film: true,
    },
  });
}

export function hapus(id) {
  return prisma.watchlist.delete({ where: { id } });
}
