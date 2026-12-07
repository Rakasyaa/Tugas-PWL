// src/middleware/auth.js
import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError.js";

export function butuhLogin(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return next(new AppError(401, "Token autentikasi diperlukan", "TOKEN_DIPERLUKAN"));
  }

  try {
    req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET);
    next();
  } catch {
    next(new AppError(401, "Token tidak valid atau sudah kedaluwarsa", "TOKEN_TIDAK_VALID"));
  }
}

export function butuhRole(...rolesDiizinkan) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AppError(401, "Autentikasi diperlukan", "TOKEN_DIPERLUKAN"));
    }
    if (!rolesDiizinkan.includes(req.user.role)) {
      return next(
        new AppError(
          403,
          `Akses ditolak. Fitur ini khusus untuk role: ${rolesDiizinkan.join(", ")}`,
          "FORBIDDEN_ROLE",
        ),
      );
    }
    next();
  };
}
