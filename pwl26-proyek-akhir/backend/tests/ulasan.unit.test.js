// tests/ulasan.unit.test.js
import { describe, expect, it } from "vitest";
import { hitungRingkasanRating } from "../src/services/ulasan.service.js";
import { skemaFilm } from "../src/validators/film.validator.js";
import { skemaRegister } from "../src/validators/auth.validator.js";

describe("Unit Test - Perhitungan Rating Film", () => {
  it("mengembalikan 0 jika daftar rating kosong", () => {
    expect(hitungRingkasanRating([])).toEqual({ ratingRata: 0, jumlahUlasan: 0 });
  });

  it("menghitung rata-rata 1 angka di belakang koma secara akurat", () => {
    expect(hitungRingkasanRating([9, 8, 10])).toEqual({ ratingRata: 9, jumlahUlasan: 3 });
    expect(hitungRingkasanRating([8, 9])).toEqual({ ratingRata: 8.5, jumlahUlasan: 2 });
    expect(hitungRingkasanRating([10, 9, 8, 8])).toEqual({ ratingRata: 8.8, jumlahUlasan: 4 });
  });
});

describe("Unit Test - Validasi Skema Joi", () => {
  it("menerima payload film valid dengan poster lokal dan multi-genre", () => {
    const { error } = skemaFilm.validate({
      kodeFilm: "MCU-11",
      judul: "Ant-Man",
      tahun: 2015,
      fase: "Phase Two",
      sutradara: "Peyton Reed",
      durasiMenit: 117,
      sinopsis: "Scott Lang mengenakan kostum Ant-Man untuk membantu Dr. Hank Pym.",
      posterUrl: "/posters/iron-man.jpg",
      genreIds: [1, 2, 4],
    });
    expect(error).toBeUndefined();
  });

  it("menolak film tanpa genre atau posterUrl tidak valid", () => {
    const { error } = skemaFilm.validate({
      kodeFilm: "MCU-99",
      judul: "Invalid",
      tahun: 2020,
      fase: "Phase Four",
      sutradara: "Sutradara",
      durasiMenit: 100,
      sinopsis: "Sinopsis cukup panjang untuk validasi.",
      posterUrl: "javascript:alert(1)",
      genreIds: [],
    });
    expect(error).toBeDefined();
  });

  it("menolak registrasi dengan password terlalu pendek", () => {
    const { error } = skemaRegister.validate({
      nama: "Rakasya",
      email: "rakasya@example.com",
      password: "123",
    });
    expect(error).toBeDefined();
  });
});
