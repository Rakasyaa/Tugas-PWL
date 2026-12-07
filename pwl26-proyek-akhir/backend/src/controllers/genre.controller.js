// src/controllers/genre.controller.js
import * as service from "../services/genre.service.js";

export async function daftar(req, res) {
  res.json(await service.daftarGenre());
}

export async function buat(req, res) {
  const baru = await service.buatGenre(req.body);
  res.status(201).json({ data: baru });
}

export async function ubah(req, res) {
  const genre = await service.ubahGenre(req.params.id, req.body);
  res.json({ data: genre });
}

export async function hapus(req, res) {
  await service.hapusGenre(req.params.id);
  res.status(204).end();
}
