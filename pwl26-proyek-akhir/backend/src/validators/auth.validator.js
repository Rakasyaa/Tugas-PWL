// src/validators/auth.validator.js
import Joi from "joi";

export const skemaRegister = Joi.object({
  nama: Joi.string().trim().min(2).max(100).required().messages({
    "string.min": "Nama minimal 2 karakter",
    "any.required": "Nama wajib diisi",
  }),
  email: Joi.string().trim().lowercase().email().max(100).required().messages({
    "string.email": "Format email tidak valid",
    "any.required": "Email wajib diisi",
  }),
  password: Joi.string().min(6).max(100).required().messages({
    "string.min": "Password minimal 6 karakter",
    "any.required": "Password wajib diisi",
  }),
});

export const skemaLogin = Joi.object({
  email: Joi.string().trim().lowercase().email().required().messages({
    "string.email": "Format email tidak valid",
    "any.required": "Email wajib diisi",
  }),
  password: Joi.string().min(1).required().messages({
    "any.required": "Password wajib diisi",
  }),
});
