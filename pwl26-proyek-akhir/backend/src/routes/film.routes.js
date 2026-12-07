// src/routes/film.routes.js
import express from "express";
import * as ctrl from "../controllers/film.controller.js";
import { butuhLogin, butuhRole } from "../middleware/auth.js";
import { validasi } from "../middleware/validasi.js";
import { skemaFilm } from "../validators/film.validator.js";

const router = express.Router();

// Publik
router.get("/", ctrl.daftar);
router.get("/:id", ctrl.detail);

// Khusus ADMIN (wajib login + role ADMIN)
router.post("/", butuhLogin, butuhRole("ADMIN"), validasi(skemaFilm), ctrl.buat);
router.put("/:id", butuhLogin, butuhRole("ADMIN"), validasi(skemaFilm), ctrl.ubah);
router.delete("/:id", butuhLogin, butuhRole("ADMIN"), ctrl.hapus);

export default router;
