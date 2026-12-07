// src/validators/ulasan.validator.js
import Joi from "joi";

export const skemaUlasan = Joi.object({
  filmId: Joi.number().integer().positive().required().messages({
    "any.required": "ID film wajib diisi",
  }),
  rating: Joi.number().integer().min(1).max(10).required().messages({
    "number.min": "Rating antara 1 sampai 10",
    "number.max": "Rating antara 1 sampai 10",
  }),
  komentar: Joi.string().trim().min(5).max(1000).required().messages({
    "string.min": "Komentar ulasan minimal 5 karakter",
    "any.required": "Komentar ulasan wajib diisi",
  }),
});
