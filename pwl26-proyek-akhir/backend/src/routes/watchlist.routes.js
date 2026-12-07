// src/routes/watchlist.routes.js
import express from "express";
import * as ctrl from "../controllers/watchlist.controller.js";
import { butuhLogin } from "../middleware/auth.js";
import { validasi } from "../middleware/validasi.js";
import { skemaUpdateWatchlist, skemaWatchlist } from "../validators/watchlist.validator.js";

const router = express.Router();

// Semua endpoint watchlist wajib login dan hanya mengakses data milik user sendiri
router.use(butuhLogin);

router.get("/", ctrl.daftar);
router.post("/", validasi(skemaWatchlist), ctrl.tambah);
router.patch("/:id", validasi(skemaUpdateWatchlist), ctrl.ubah);
router.delete("/:id", ctrl.hapus);

export default router;
