// src/services/genre.service.js
import * as data from "../data/genre.data.js";
import { AppError } from "../utils/AppError.js";

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(400, "ID genre tidak valid", "INVALID_ID");
  }
  return id;
}

export async function daftarGenre() {
  const daftar = await data.semua();
  return { total: daftar.length, data: daftar };
}

export async function buatGenre({ nama, deskripsi }) {
  if (await data.cariByNama(nama)) {
    throw new AppError(409, `Genre "${nama}" sudah ada`, "GENRE_DUPLIKAT");
  }
  return data.simpan({ nama, deskripsi });
}

export async function ubahGenre(rawId, { nama, deskripsi }) {
  const id = parseId(rawId);
  const existing = await data.cariById(id);
  if (!existing) {
    throw new AppError(404, "Genre tidak ditemukan", "GENRE_NOT_FOUND");
  }
  if (nama !== existing.nama && (await data.cariByNama(nama))) {
    throw new AppError(409, `Genre "${nama}" sudah ada`, "GENRE_DUPLIKAT");
  }
  return data.ubah(id, { nama, deskripsi });
}

export async function hapusGenre(rawId) {
  const id = parseId(rawId);
  const existing = await data.cariById(id);
  if (!existing) {
    throw new AppError(404, "Genre tidak ditemukan", "GENRE_NOT_FOUND");
  }
  await data.hapus(id);
}
