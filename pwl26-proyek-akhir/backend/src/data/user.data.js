// src/data/user.data.js
import { prisma } from "../lib/prisma.js";

export function cariByEmail(email) {
  return prisma.user.findUnique({ where: { email } });
}

export function cariById(id) {
  return prisma.user.findUnique({
    where: { id },
    select: { id: true, nama: true, email: true, role: true, createdAt: true },
  });
}

export function simpan({ nama, email, passwordHash, role = "MEMBER" }) {
  return prisma.user.create({
    data: { nama, email, passwordHash, role },
    select: { id: true, nama: true, email: true, role: true, createdAt: true },
  });
}
