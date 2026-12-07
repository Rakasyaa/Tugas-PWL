<script setup>
import { onMounted, ref } from "vue";
import { RouterLink } from "vue-router";
import { api } from "../services/api";
import FilmCard from "../components/FilmCard.vue";
import PosterImage from "../components/PosterImage.vue";
import StateMessage from "../components/StateMessage.vue";

const unggulan = ref([]);
const loading = ref(true);
const error = ref("");

const heroPosters = [
  { url: "/posters/iron-man.jpg", alt: "Poster Iron Man" },
  { url: "/posters/avengers-endgame.jpg", alt: "Poster Avengers: Endgame" },
  { url: "/posters/spider-man-no-way-home.jpg", alt: "Poster Spider-Man: No Way Home" },
];

async function muatUnggulan() {
  loading.value = true;
  error.value = "";
  try {
    const res = await api("/api/film?sort=rating_desc");
    unggulan.value = (res.data ?? []).slice(0, 4);
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

onMounted(muatUnggulan);
</script>

<template>
  <section class="hero">
    <div>
      <p class="kicker">EAS Proyek Akhir • Full-Stack PWL</p>
      <h1>THE MARVEL<br /><span>CINEMATIC</span><br />UNIVERSE</h1>
      <p class="lead">
        Katalog film Marvel Cinematic Universe lengkap dengan poster asli, filter genre banyak-ke-banyak,
        ulasan pengguna berbasis transaksi database, serta daftar tonton (watchlist) pribadi.
      </p>
      <div class="actions-row">
        <RouterLink class="button" to="/film">Jelajahi Daftar Film →</RouterLink>
        <RouterLink class="button button-secondary" to="/genre">Lihat Genre</RouterLink>
      </div>
    </div>

    <div class="hero-posters" aria-label="Cuplikan poster film Marvel">
      <div v-for="p in heroPosters" :key="p.url" class="hero-poster-slot">
        <PosterImage :src="p.url" :alt="p.alt" loading="eager" />
      </div>
    </div>
  </section>

  <section style="margin-top: 32px">
    <div class="section-heading">
      <div>
        <p class="kicker">Rating Tertinggi</p>
        <h2>Film Unggulan</h2>
      </div>
      <RouterLink class="detail-link" to="/film">Lihat semua film →</RouterLink>
    </div>

    <StateMessage
      v-if="loading"
      tipe="loading"
      judul="Memuat Film Unggulan"
      pesan="Mengambil data film beserta poster dari server API..."
    />
    <StateMessage
      v-else-if="error"
      tipe="error"
      judul="Gagal Memuat Data"
      :pesan="error"
      @ulang="muatUnggulan"
    />
    <StateMessage
      v-else-if="unggulan.length === 0"
      tipe="kosong"
      judul="Belum Ada Film"
      pesan="Database film masih kosong. Jalankan seed atau tambahkan film melalui halaman Admin."
    />
    <div v-else class="film-grid">
      <FilmCard v-for="film in unggulan" :key="film.id" :film="film" />
    </div>
  </section>
</template>
