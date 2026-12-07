// src/routes/auth.routes.js
import express from "express";
import * as ctrl from "../controllers/auth.controller.js";
import { butuhLogin } from "../middleware/auth.js";
import { validasi } from "../middleware/validasi.js";
import { skemaLogin, skemaRegister } from "../validators/auth.validator.js";

const router = express.Router();

router.post("/register", validasi(skemaRegister), ctrl.register);
router.post("/login", validasi(skemaLogin), ctrl.login);
router.get("/me", butuhLogin, ctrl.me);

export default router;
