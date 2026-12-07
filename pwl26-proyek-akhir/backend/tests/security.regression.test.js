// tests/security.regression.test.js
import { beforeAll, describe, expect, it } from "vitest";
import request from "supertest";
import jwt from "jsonwebtoken";
import { createApp } from "../src/app.js";

let app;

beforeAll(() => {
  process.env.NODE_ENV = "test";
  process.env.JWT_SECRET = "test-secret-key-minimal-32-karakter-untuk-vitest";
  process.env.CORS_ORIGIN = "http://localhost:5173";
  app = createApp();
});

describe("Uji Regresi Keamanan (OWASP & Otorisasi)", () => {
  it("mengembalikan header keamanan Helmet pada respons API", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
    expect(res.headers["x-content-type-options"]).toBe("nosniff");
    expect(res.headers["x-frame-options"]).toBeDefined();
  });

  it("menolak akses POST /api/film tanpa token (401 Unauthorized)", async () => {
    const res = await request(app).post("/api/film").send({ judul: "Film Gelap" });
    expect(res.status).toBe(401);
    expect(res.body.error.kode).toBe("TOKEN_DIPERLUKAN");
  });

  it("menolak token palsu / signature salah (401 Unauthorized)", async () => {
    const tokenPalsu = jwt.sign({ id: 1, role: "ADMIN" }, "kunci-palsu-salah");
    const res = await request(app)
      .post("/api/film")
      .set("Authorization", `Bearer ${tokenPalsu}`)
      .send({});
    expect(res.status).toBe(401);
    expect(res.body.error.kode).toBe("TOKEN_TIDAK_VALID");
  });

  it("menolak role MEMBER saat mengakses endpoint khusus ADMIN (403 Forbidden - OWASP A01)", async () => {
    const tokenMember = jwt.sign(
      { id: 2, nama: "Member Biasa", email: "member@test.com", role: "MEMBER" },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );
    const res = await request(app)
      .post("/api/film")
      .set("Authorization", `Bearer ${tokenMember}`)
      .send({ judul: "Coba Bypass Admin" });

    expect(res.status).toBe(403);
    expect(res.body.error.kode).toBe("FORBIDDEN_ROLE");
  });

  it("menolak origin di luar whitelist CORS (403 CORS_FORBIDDEN)", async () => {
    const res = await request(app).get("/").set("Origin", "https://evil-attacker.example");
    expect(res.status).toBe(403);
    expect(res.body.error.kode).toBe("CORS_FORBIDDEN");
  });

  it("mengembalikan daftar poster lokal yang sudah diunduh di /api/posters", async () => {
    const res = await request(app).get("/api/posters");
    expect(res.status).toBe(200);
    expect(res.body.total).toBeGreaterThanOrEqual(10);
    expect(res.body.data[0].url).toMatch(/^\/posters\/.+\.jpg$/);
  });

  it("menangani rute tidak dikenal secara seragam dengan 404 ROUTE_NOT_FOUND", async () => {
    const res = await request(app).get("/api/rute-tidak-ada");
    expect(res.status).toBe(404);
    expect(res.body.error.kode).toBe("ROUTE_NOT_FOUND");
  });
});
