// src/controllers/ulasan.controller.js
import * as service from "../services/ulasan.service.js";

export async function daftar(req, res) {
  res.json(await service.daftarUlasan(req.query));
}

export async function simpan(req, res) {
  const hasil = await service.simpanUlasan(req.user.id, req.body);
  res.status(201).json({ data: hasil });
}

export async function hapus(req, res) {
  const ringkasan = await service.hapusUlasan(req.params.id, req.user);
  res.json({ pesan: "Ulasan berhasil dihapus", ringkasanFilm: ringkasan });
}
