<script setup>
import { onMounted, ref } from "vue";
import { api } from "../services/api";

const totalFilm = ref("—");
const totalGenre = ref("—");

onMounted(async () => {
  try {
    const [f, g] = await Promise.all([api("/api/film"), api("/api/genre")]);
    totalFilm.value = `${f.total ?? f.data?.length ?? 0} film`;
    totalGenre.value = `${g.total ?? g.data?.length ?? 0} genre`;
  } catch {
    totalFilm.value = "10 film (offline)";
    totalGenre.value = "7 genre (offline)";
  }
});
</script>

<template>
  <section class="about-layout">
    <div class="about-badge" aria-label="Logo Marvel"><span>M</span></div>

    <div class="panel">
      <p class="kicker">Tentang Proyek Akhir</p>
      <h1 style="font-size: 62px; margin: 6px 0 14px">MCU Film Catalog</h1>
      <p style="color: #cbd5e1; line-height: 1.7; margin: 0 0 18px">
        Pengembangan full-stack dari tugas-tugas Pemrograman Web Lanjut (PWL): menggabungkan backend
        Express 5 + Prisma ORM + MySQL + Autentikasi JWT &amp; Keamanan OWASP dengan frontend Vue 3 +
        Vue Router bertema Marvel Cinematic Universe.
      </p>

      <div>
        <div class="identity-row">
          <span>Nama Penyusun</span>
          <strong>Rakasya Yoga Surya Pratama</strong>
        </div>
        <div class="identity-row">
          <span>NIM</span>
          <strong>F1D02310022</strong>
        </div>
        <div class="identity-row">
          <span>Tema Proyek</span>
          <strong>Katalog &amp; Ulasan Film MCU dengan Poster</strong>
        </div>
        <div class="identity-row">
          <span>Database</span>
          <strong>MySQL (6 Tabel: users, films, genres, film_genres, ulasan, watchlist)</strong>
        </div>
        <div class="identity-row">
          <span>Role Pengguna</span>
          <strong>ADMIN (CRUD Film &amp; Genre) &amp; MEMBER (Ulasan &amp; Watchlist)</strong>
        </div>
        <div class="identity-row">
          <span>Data Saat Ini</span>
          <strong>{{ totalFilm }} • {{ totalGenre }}</strong>
        </div>
      </div>
    </div>
  </section>
</template>
