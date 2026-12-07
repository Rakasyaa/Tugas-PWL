// frontend/e2e/film-flow.spec.js
// Contoh skenario End-to-End Playwright (Materi 13)
// Jalankan saat backend (port 3000) & frontend (port 5173) aktif:
//   npx playwright test

import { test, expect } from "@playwright/test";

const BASE_URL = process.env.E2E_BASE_URL || "http://localhost:5173";

test("alur utama: lihat katalog film berposter, buka detail, login MEMBER, dan buka watchlist", async ({
  page,
}) => {
  // 1. Buka halaman daftar film
  await page.goto(`${BASE_URL}/film`);
  await expect(page.getByRole("heading", { name: "Daftar Film" })).toBeVisible();
  await expect(page.locator(".film-card img").first()).toBeVisible();

  // 2. Klik salah satu film untuk membuka halaman detail
  await page.locator(".film-card .detail-link").first().click();
  await expect(page.getByText("Rating Rata-Rata")).toBeVisible();

  // 3. Login sebagai MEMBER
  await page.goto(`${BASE_URL}/login`);
  await page.getByLabel("Email").fill("rakasya@mcufilm.test");
  await page.getByLabel("Password").fill("Member123!");
  await page.getByRole("button", { name: "Masuk" }).click();

  // 4. Pastikan menu Watchlist muncul dan dapat diakses
  await expect(page.getByRole("link", { name: "Watchlist" })).toBeVisible();
  await page.getByRole("link", { name: "Watchlist" }).click();
  await expect(page.getByRole("heading", { name: "Watchlist Saya" })).toBeVisible();
});
