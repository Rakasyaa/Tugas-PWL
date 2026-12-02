<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { filmAwal } from '../data/film'

const route = useRoute()
const film = computed(() => filmAwal.find((item) => item.id === Number(route.params.id)))
</script>

<template>
  <section class="detail-layout">
    <RouterLink class="back-link" to="/film">← Kembali ke daftar film</RouterLink>

    <div v-if="film" class="detail-panel">
      <p class="kicker">Marvel movie #{{ film.id }}</p>
      <h1>{{ film.judul }}</h1>
      <p class="description">Salah satu bagian dari perjalanan panjang Marvel Cinematic Universe yang menghubungkan para pahlawan dalam satu dunia.</p>
      <div class="detail-grid">
        <div class="detail-item"><small>Judul</small><strong>{{ film.judul }}</strong></div>
        <div class="detail-item"><small>Tahun rilis</small><strong>{{ film.tahun }}</strong></div>
        <div class="detail-item"><small>Genre</small><strong>{{ film.genre }}</strong></div>
        <div class="detail-item"><small>Rating</small><strong>★ {{ film.rating }} / 10</strong></div>
        <div class="detail-item"><small>Fase MCU</small><strong>{{ film.fase }}</strong></div>
        <div class="detail-item"><small>ID film</small><strong>{{ film.id }}</strong></div>
      </div>
    </div>

    <div v-else class="empty-state detail-panel">
      <p class="kicker">404 • Film</p>
      <h1>Film tidak ditemukan</h1>
      <p>Maaf, film dengan ID {{ route.params.id }} tidak ada di dalam koleksi.</p>
      <RouterLink class="button" to="/film">Kembali ke daftar</RouterLink>
    </div>
  </section>
</template>
