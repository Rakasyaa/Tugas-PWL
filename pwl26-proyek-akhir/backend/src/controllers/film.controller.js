// src/controllers/film.controller.js
import * as service from "../services/film.service.js";

export async function daftar(req, res) {
  res.json(await service.daftarFilm(req.query));
}

export async function detail(req, res) {
  const film = await service.detailFilm(req.params.id);
  res.json({ data: film });
}

export async function buat(req, res) {
  const baru = await service.buatFilm(req.body);
  res.status(201).json({ data: baru });
}

export async function ubah(req, res) {
  const film = await service.ubahFilm(req.params.id, req.body);
  res.json({ data: film });
}

export async function hapus(req, res) {
  await service.hapusFilm(req.params.id);
  res.status(204).end();
}
