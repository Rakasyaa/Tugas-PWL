// src/validators/watchlist.validator.js
import Joi from "joi";

const STATUS_VALID = ["INGIN_TONTON", "SEDANG_TONTON", "SUDAH_TONTON"];

export const skemaWatchlist = Joi.object({
  filmId: Joi.number().integer().positive().required().messages({
    "any.required": "ID film wajib diisi",
  }),
  status: Joi.string()
    .valid(...STATUS_VALID)
    .default("INGIN_TONTON"),
  catatan: Joi.string().trim().allow("").max(255).default(""),
});

export const skemaUpdateWatchlist = Joi.object({
  status: Joi.string()
    .valid(...STATUS_VALID)
    .required(),
  catatan: Joi.string().trim().allow("").max(255).default(""),
});
