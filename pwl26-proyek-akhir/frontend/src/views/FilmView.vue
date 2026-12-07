<script setup>
import { onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { api } from "../services/api";
import FilmCard from "../components/FilmCard.vue";
import StateMessage from "../components/StateMessage.vue";

const route = useRoute();

const films = ref([]);
const genres = ref([]);
const loading = ref(true);
const error = ref("");

const q = ref("");
const genreId = ref(route.query.genreId ? String(route.query.genreId) : "");
const fase = ref("");
const sort = ref("tahun_asc");
const forbiddenBanner = ref(route.query.forbidden === "1");

const daftarFase = ["Phase One", "Phase Two", "Phase Three", "Phase Four", "Phase Five"];

async function muatGenre() {
  try {
    const res = await api("/api/genre");
    genres.value = res.data ?? [];
  } catch {
    genres.value = [];
  }
}

async function muatFilm() {
  loading.value = true;
  error.value = "";
  try {
    const params = new URLSearchParams();
    if (q.value.trim()) params.set("q", q.value.trim());
    if (genreId.value) params.set("genreId", genreId.value);
    if (fase.value) params.set("fase", fase.value);
    if (sort.value) params.set("sort", sort.value);

    const qs = params.toString();
    const res = await api(`/api/film${qs ? `?${qs}` : ""}`);
    films.value = res.data ?? [];
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

function resetFilter() {
  q.value = "";
  genreId.value = "";
  fase.value = "";
  sort.value = "tahun_asc";
}

let debounceTimer = null;
watch([q, genreId, fase, sort], () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(muatFilm, 220);
});

onMounted(async () => {
  await Promise.all([muatGenre(), muatFilm()]);
});
</script>

<template>
  <section>
    <div v-if="forbiddenBanner" class="alert alert-error" role="alert">
      Halaman yang Anda buka hanya dapat diakses oleh pengguna dengan role <strong>ADMIN</strong>.
    </div>

    <div class="section-heading">
      <div>
        <p class="kicker">Movie Collection</p>
        <h1 style="font-size: clamp(46px, 6vw, 66px); margin: 6px 0 0">Daftar Film</h1>
      </div>
      <p v-if="!loading && !error">{{ films.length }} film ditemukan</p>
    </div>

    <div class="toolbar" role="search" aria-label="Filter dan pencarian film">
      <div class="field">
        <label for="cari-film">Cari Judul / Sutradara</label>
        <input
          id="cari-film"
          v-model="q"
          class="input"
          type="search"
          placeholder="Contoh: Avengers, Iron Man..."
        />
      </div>

      <div class="field">
        <label for="filter-genre">Genre</label>
        <select id="filter-genre" v-model="genreId" class="select">
          <option value="">Semua Genre</option>
          <option v-for="g in genres" :key="g.id" :value="String(g.id)">
            {{ g.nama }} ({{ g.jumlahFilm }})
          </option>
        </select>
      </div>

      <div class="field">
        <label for="filter-fase">Fase MCU</label>
        <select id="filter-fase" v-model="fase" class="select">
          <option value="">Semua Fase</option>
          <option v-for="f in daftarFase" :key="f" :value="f">{{ f }}</option>
        </select>
      </div>

      <div class="field">
        <label for="urut-film">Urutkan</label>
        <select id="urut-film" v-model="sort" class="select">
          <option value="tahun_asc">Tahun Terlama</option>
          <option value="tahun_desc">Tahun Terbaru</option>
          <option value="rating_desc">Rating Tertinggi</option>
          <option value="judul_asc">Judul A–Z</option>
        </select>
      </div>
    </div>

    <StateMessage
      v-if="loading"
      tipe="loading"
      judul="Memuat Koleksi Film"
      pesan="Sedang mengambil daftar film dari API..."
    />
    <StateMessage
      v-else-if="error"
      tipe="error"
      judul="Gagal Mengambil Daftar Film"
      :pesan="error"
      @ulang="muatFilm"
    />
    <div v-else-if="films.length === 0" class="state-box">
      <h2 style="font-size: 36px; margin-bottom: 8px">Film Tidak Ditemukan</h2>
      <p style="color: var(--muted); margin: 0 0 16px">
        Tidak ada film yang cocok dengan kata kunci atau filter yang dipilih.
      </p>
      <button type="button" class="button button-secondary" @click="resetFilter">Reset Filter</button>
    </div>

    <div v-else class="film-grid">
      <FilmCard v-for="film in films" :key="film.id" :film="film" />
    </div>
  </section>
</template>
