// src/validators/film.validator.js
import Joi from "joi";

export const skemaFilm = Joi.object({
  kodeFilm: Joi.string().trim().min(2).max(20).required().messages({
    "any.required": "Kode film wajib diisi (contoh: MCU-11)",
  }),
  judul: Joi.string().trim().min(1).max(150).required().messages({
    "any.required": "Judul film wajib diisi",
  }),
  tahun: Joi.number().integer().min(1980).max(2035).required().messages({
    "number.min": "Tahun rilis minimal 1980",
    "number.max": "Tahun rilis maksimal 2035",
  }),
  fase: Joi.string().trim().min(2).max(50).required().messages({
    "any.required": "Fase MCU wajib diisi",
  }),
  sutradara: Joi.string().trim().min(2).max(100).required().messages({
    "any.required": "Nama sutradara wajib diisi",
  }),
  durasiMenit: Joi.number().integer().min(30).max(400).required().messages({
    "number.min": "Durasi film minimal 30 menit",
  }),
  sinopsis: Joi.string().trim().min(10).max(2000).required().messages({
    "string.min": "Sinopsis minimal 10 karakter",
  }),
  posterUrl: Joi.string()
    .trim()
    .max(255)
    .pattern(/^(\/posters\/[a-zA-Z0-9._-]+|https?:\/\/.+)$/)
    .required()
    .messages({
      "string.pattern.base": "Poster harus berupa path /posters/... atau URL http(s)://...",
    }),
  genreIds: Joi.array().items(Joi.number().integer().positive()).min(1).required().messages({
    "array.min": "Pilih minimal satu genre",
    "any.required": "Minimal satu genre wajib dipilih",
  }),
});
