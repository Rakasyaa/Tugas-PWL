// src/data/ulasan.data.js
import { prisma } from "../lib/prisma.js";

export function semua({ filmId } = {}) {
  return prisma.ulasan.findMany({
    where: filmId ? { filmId: Number(filmId) } : undefined,
    include: {
      user: { select: { id: true, nama: true, role: true } },
      film: { select: { id: true, kodeFilm: true, judul: true, posterUrl: true } },
    },
    orderBy: { createdAt: "desc" },
  });
}

export function cariById(id) {
  return prisma.ulasan.findUnique({
    where: { id },
    include: {
      user: { select: { id: true, nama: true, role: true } },
    },
  });
}
