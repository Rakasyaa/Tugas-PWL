// src/services/auth.service.js
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as data from "../data/user.data.js";
import { AppError } from "../utils/AppError.js";

export async function register({ nama, email, password }) {
  if (await data.cariByEmail(email)) {
    throw new AppError(409, "Email sudah terdaftar", "EMAIL_DUPLIKAT");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  // Role publik saat register selalu MEMBER (mencegah privilege escalation)
  return data.simpan({ nama, email, passwordHash, role: "MEMBER" });
}

export async function login({ email, password }) {
  const user = await data.cariByEmail(email);
  const cocok = user && (await bcrypt.compare(password, user.passwordHash));

  if (!cocok) {
    throw new AppError(401, "Email atau password salah", "LOGIN_GAGAL");
  }

  const payload = {
    id: user.id,
    nama: user.nama,
    email: user.email,
    role: user.role,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "4h" });

  return {
    token,
    user: payload,
  };
}

export async function profilSaya(userId) {
  const user = await data.cariById(userId);
  if (!user) {
    throw new AppError(404, "Pengguna tidak ditemukan", "USER_NOT_FOUND");
  }
  return user;
}
