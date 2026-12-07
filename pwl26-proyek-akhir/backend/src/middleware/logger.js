// src/middleware/logger.js
export function logger(req, res, next) {
  const mulai = Date.now();
  res.on("finish", () => {
    const ms = Date.now() - mulai;
    if (process.env.NODE_ENV !== "test") {
      console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms} ms)`);
    }
  });
  next();
}
