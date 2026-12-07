<script setup>
import { RouterLink } from "vue-router";
import PosterImage from "./PosterImage.vue";

defineProps({
  film: { type: Object, required: true },
});
</script>

<template>
  <article class="film-card">
    <RouterLink :to="`/film/${film.id}`" class="poster-frame">
      <PosterImage :src="film.posterUrl" :alt="`Poster film ${film.judul}`" />
      <span class="poster-badge">{{ film.fase }}</span>
      <span class="poster-rating">★ {{ Number(film.ratingRata || 0).toFixed(1) }}</span>
    </RouterLink>

    <div class="film-card-body">
      <div>
        <h3>{{ film.judul }}</h3>
        <p class="film-meta">{{ film.tahun }} • {{ film.durasiMenit }} mnt • {{ film.sutradara }}</p>
        <div class="genre-tags">
          <span v-for="g in film.genres" :key="g.id" class="tag">{{ g.nama }}</span>
        </div>
      </div>

      <div class="card-bottom">
        <span style="color: var(--muted)">{{ film.jumlahUlasan }} ulasan</span>
        <RouterLink class="detail-link" :to="`/film/${film.id}`">Detail →</RouterLink>
      </div>
    </div>
  </article>
</template>
