// src/routes/ulasan.routes.js
import express from "express";
import * as ctrl from "../controllers/ulasan.controller.js";
import { butuhLogin } from "../middleware/auth.js";
import { validasi } from "../middleware/validasi.js";
import { skemaUlasan } from "../validators/ulasan.validator.js";

const router = express.Router();

// Publik
router.get("/", ctrl.daftar);

// Wajib login (MEMBER atau ADMIN)
router.post("/", butuhLogin, validasi(skemaUlasan), ctrl.simpan);
router.delete("/:id", butuhLogin, ctrl.hapus);

export default router;
