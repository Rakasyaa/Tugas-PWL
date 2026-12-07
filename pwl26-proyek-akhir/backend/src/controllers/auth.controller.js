// src/controllers/auth.controller.js
import * as service from "../services/auth.service.js";

export async function register(req, res) {
  const user = await service.register(req.body);
  res.status(201).json({ data: user });
}

export async function login(req, res) {
  const hasil = await service.login(req.body);
  res.json(hasil);
}

export async function me(req, res) {
  const user = await service.profilSaya(req.user.id);
  res.json({ data: user });
}
