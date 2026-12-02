<script setup>
import { filmAwal } from '../data/film'
</script>

<template>
  <section>
    <div class="section-heading">
      <div>
        <p class="kicker">Movie collection</p>
        <h1 style="font-size: 58px; margin: 8px 0 0">Daftar Film</h1>
      </div>
      <p>{{ filmAwal.length }} film MCU pilihan</p>
    </div>

    <div class="film-grid">
      <article v-for="film in filmAwal" :key="film.id" class="film-card">
        <div>
          <span class="film-number">#{{ String(film.id).padStart(2, '0') }}</span>
          <h3>{{ film.judul }}</h3>
          <p class="film-meta">{{ film.tahun }} • {{ film.genre }}<br />{{ film.fase }}</p>
        </div>
        <div class="card-bottom">
          <span class="rating">★ {{ film.rating }} / 10</span>
          <RouterLink class="detail-link" :to="`/film/${film.id}`">Detail →</RouterLink>
        </div>
      </article>
    </div>
  </section>
</template>
