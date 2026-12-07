// src/controllers/watchlist.controller.js
import * as service from "../services/watchlist.service.js";

export async function daftar(req, res) {
  res.json(await service.daftarWatchlist(req.user.id));
}

export async function tambah(req, res) {
  const baru = await service.tambahWatchlist(req.user.id, req.body);
  res.status(201).json({ data: baru });
}

export async function ubah(req, res) {
  const item = await service.ubahWatchlist(req.params.id, req.user.id, req.body);
  res.json({ data: item });
}

export async function hapus(req, res) {
  await service.hapusWatchlist(req.params.id, req.user.id);
  res.status(204).end();
}
