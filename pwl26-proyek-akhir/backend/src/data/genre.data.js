// src/data/genre.data.js
import { prisma } from "../lib/prisma.js";

export async function semua() {
  const rows = await prisma.genre.findMany({
    include: {
      _count: { select: { films: true } },
    },
    orderBy: { nama: "asc" },
  });

  return rows.map((g) => ({
    id: g.id,
    nama: g.nama,
    deskripsi: g.deskripsi,
    jumlahFilm: g._count.films,
  }));
}

export function cariById(id) {
  return prisma.genre.findUnique({ where: { id } });
}

export function cariByNama(nama) {
  return prisma.genre.findUnique({ where: { nama } });
}

export function simpan(data) {
  return prisma.genre.create({ data });
}

export function ubah(id, data) {
  return prisma.genre.update({ where: { id }, data });
}

export function hapus(id) {
  return prisma.genre.delete({ where: { id } });
}
