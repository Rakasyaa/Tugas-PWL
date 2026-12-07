// src/middleware/errorHandler.js
export function errorHandler(err, req, res, next) {
  // Tangani error spesifik Prisma bila lolos ke errorHandler
  if (err?.code === "P2002") {
    return res.status(409).json({
      error: {
        pesan: "Data duplikat: nilai unik sudah digunakan",
        kode: "DATA_DUPLIKAT",
      },
    });
  }
  if (err?.code === "P2025") {
    return res.status(404).json({
      error: {
        pesan: "Data tidak ditemukan",
        kode: "NOT_FOUND",
      },
    });
  }

  const status = err.status ?? 500;
  if (status >= 500 && process.env.NODE_ENV !== "test") {
    console.error(err);
  }

  res.status(status).json({
    error: {
      pesan: status < 500 ? err.message : "Terjadi kesalahan pada server",
      kode: err.kode ?? (status < 500 ? "REQUEST_ERROR" : "INTERNAL_ERROR"),
    },
  });
}
