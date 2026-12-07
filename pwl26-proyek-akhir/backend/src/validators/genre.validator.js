// src/validators/genre.validator.js
import Joi from "joi";

export const skemaGenre = Joi.object({
  nama: Joi.string().trim().min(2).max(60).required().messages({
    "string.min": "Nama genre minimal 2 karakter",
    "any.required": "Nama genre wajib diisi",
  }),
  deskripsi: Joi.string().trim().allow("").max(255).default(""),
});
