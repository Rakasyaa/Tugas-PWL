// src/app.js
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/auth.routes.js";
import filmRoutes from "./routes/film.routes.js";
import genreRoutes from "./routes/genre.routes.js";
import ulasanRoutes from "./routes/ulasan.routes.js";
import watchlistRoutes from "./routes/watchlist.routes.js";
import { logger } from "./middleware/logger.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { AppError } from "./utils/AppError.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const POSTER_DIR = path.resolve(__dirname, "../public/posters");

export function createApp() {
  const app = express();

  // Header keamanan (OWASP Materi 10), izinkan gambar poster dimuat lintas origin frontend
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    }),
  );

  // CORS berbasis whitelist environment variable
  const allowedOrigins = (process.env.CORS_ORIGIN ?? "http://localhost:5173,http://127.0.0.1:5173")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new AppError(403, "Origin tidak diizinkan oleh kebijakan CORS", "CORS_FORBIDDEN"));
      },
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
    }),
  );

  // Rate limiting (OWASP A07 - proteksi brute force & flood)
  if (process.env.NODE_ENV !== "test") {
    const generalLimiter = rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 300,
      standardHeaders: true,
      legacyHeaders: false,
      message: {
        error: {
          pesan: "Terlalu banyak permintaan, coba lagi beberapa menit lagi",
          kode: "RATE_LIMITED",
        },
      },
    });

    const authLimiter = rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 30,
      standardHeaders: true,
      legacyHeaders: false,
      message: {
        error: {
          pesan: "Terlalu banyak percobaan autentikasi, coba lagi 15 menit lagi",
          kode: "AUTH_RATE_LIMITED",
        },
      },
    });

    app.use("/api", generalLimiter);
    app.use("/api/auth", authLimiter);
  }

  app.use(express.json({ limit: "1mb" }));
  app.use(logger);

  // Sajikan gambar poster film yang tersimpan di backend/public/posters
  app.use("/posters", express.static(POSTER_DIR, { maxAge: "7d" }));

  app.get("/", (req, res) => {
    res.json({
      nama: "MCU Film Catalog API",
      versi: "1.0.0",
      status: "aktif",
      dokumentasi: {
        auth: "/api/auth",
        film: "/api/film",
        genre: "/api/genre",
        ulasan: "/api/ulasan",
        watchlist: "/api/watchlist",
        posters: "/api/posters",
      },
    });
  });

  // Daftar file poster lokal yang sudah di-download untuk memudahkan form admin
  app.get("/api/posters", (req, res) => {
    const files = fs.existsSync(POSTER_DIR)
      ? fs
          .readdirSync(POSTER_DIR)
          .filter((f) => /\.(jpg|jpeg|png|webp)$/i.test(f))
          .sort()
          .map((file) => ({
            nama: file,
            url: `/posters/${file}`,
          }))
      : [];
    res.json({ total: files.length, data: files });
  });

  app.use("/api/auth", authRoutes);
  app.use("/api/film", filmRoutes);
  app.use("/api/genre", genreRoutes);
  app.use("/api/ulasan", ulasanRoutes);
  app.use("/api/watchlist", watchlistRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
