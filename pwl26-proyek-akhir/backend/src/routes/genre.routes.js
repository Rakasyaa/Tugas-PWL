// src/routes/genre.routes.js
import express from "express";
import * as ctrl from "../controllers/genre.controller.js";
import { butuhLogin, butuhRole } from "../middleware/auth.js";
import { validasi } from "../middleware/validasi.js";
import { skemaGenre } from "../validators/genre.validator.js";

const router = express.Router();

// Publik
router.get("/", ctrl.daftar);

// Khusus ADMIN
router.post("/", butuhLogin, butuhRole("ADMIN"), validasi(skemaGenre), ctrl.buat);
router.put("/:id", butuhLogin, butuhRole("ADMIN"), validasi(skemaGenre), ctrl.ubah);
router.delete("/:id", butuhLogin, butuhRole("ADMIN"), ctrl.hapus);

export default router;
