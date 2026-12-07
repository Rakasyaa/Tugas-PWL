// index.js
import "dotenv/config";
import { createApp } from "./src/app.js";

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET belum diatur di file .env");
  process.exit(1);
}

const app = createApp();
const PORT = process.env.PORT ?? 3000;

app.listen(PORT, (err) => {
  if (err) {
    console.error("Gagal menjalankan server:", err.message);
    process.exit(1);
  }
  console.log(`Server MCU Film API berjalan di http://localhost:${PORT}`);
});
