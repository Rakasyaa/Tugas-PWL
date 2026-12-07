<script setup>
import { onMounted, ref } from "vue";
import { RouterLink } from "vue-router";
import { api } from "../services/api";
import { useAuth } from "../stores/auth";
import StateMessage from "../components/StateMessage.vue";

const { isAdmin } = useAuth();

const genres = ref([]);
const loading = ref(true);
const error = ref("");

const nama = ref("");
const deskripsi = ref("");
const formError = ref("");
const formSukses = ref("");
const menyimpan = ref(false);

async function muatGenre() {
  loading.value = true;
  error.value = "";
  try {
    const res = await api("/api/genre");
    genres.value = res.data ?? [];
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

async function tambahGenre() {
  formError.value = "";
  formSukses.value = "";
  if (nama.value.trim().length < 2) {
    formError.value = "Nama genre minimal 2 karakter.";
    return;
  }
  menyimpan.value = true;
  try {
    await api("/api/genre", {
      method: "POST",
      body: { nama: nama.value.trim(), deskripsi: deskripsi.value.trim() },
    });
    nama.value = "";
    deskripsi.value = "";
    formSukses.value = "Genre baru berhasil ditambahkan.";
    await muatGenre();
  } catch (err) {
    formError.value = err.message;
  } finally {
    menyimpan.value = false;
  }
}

async function hapusGenre(g) {
  if (!window.confirm(`Hapus genre "${g.nama}"?`)) return;
  formError.value = "";
  try {
    await api(`/api/genre/${g.id}`, { method: "DELETE" });
    await muatGenre();
  } catch (err) {
    formError.value = err.message;
  }
}

onMounted(muatGenre);
</script>

<template>
  <section>
    <div class="section-heading">
      <div>
        <p class="kicker">Relasi Banyak-ke-Banyak</p>
        <h1 style="font-size: clamp(46px, 6vw, 66px); margin: 6px 0 0">Daftar Genre</h1>
      </div>
      <p>{{ genres.length }} kategori genre tersedia</p>
    </div>

    <div v-if="isAdmin" class="panel" style="margin-bottom: 26px">
      <p class="kicker">Khusus Admin</p>
      <h2 style="font-size: 32px; margin-bottom: 12px">Tambah Genre Baru</h2>
      <div v-if="formError" class="alert alert-error" role="alert">{{ formError }}</div>
      <div v-if="formSukses" class="alert alert-success" role="status">{{ formSukses }}</div>
      <form class="form-grid-2" @submit.prevent="tambahGenre" novalidate>
        <div class="field">
          <label for="genre-nama">Nama Genre</label>
          <input id="genre-nama" v-model="nama" class="input" placeholder="Contoh: Mystery" required />
        </div>
        <div class="field">
          <label for="genre-desk">Deskripsi Singkat</label>
          <input
            id="genre-desk"
            v-model="deskripsi"
            class="input"
            placeholder="Deskripsi singkat genre film..."
          />
        </div>
        <div>
          <button type="submit" class="button" :disabled="menyimpan">
            {{ menyimpan ? "Menyimpan..." : "+ Simpan Genre" }}
          </button>
        </div>
      </form>
    </div>

    <StateMessage
      v-if="loading"
      tipe="loading"
      judul="Memuat Genre"
      pesan="Mengambil kategori genre dari server..."
    />
    <StateMessage
      v-else-if="error"
      tipe="error"
      judul="Gagal Memuat Genre"
      :pesan="error"
      @ulang="muatGenre"
    />
    <StateMessage
      v-else-if="genres.length === 0"
      tipe="kosong"
      judul="Belum Ada Genre"
      pesan="Data genre belum tersedia."
    />

    <div v-else class="genre-grid">
      <article v-for="g in genres" :key="g.id" class="genre-card">
        <div>
          <span class="tag">{{ g.jumlahFilm }} film</span>
          <h2 style="font-size: 32px; margin: 10px 0 6px">{{ g.nama }}</h2>
          <p style="margin: 0; color: var(--muted); font-size: 14px; line-height: 1.6">
            {{ g.deskripsi || "Kategori genre film MCU." }}
          </p>
        </div>

        <div class="card-bottom">
          <RouterLink class="detail-link" :to="`/film?genreId=${g.id}`">Lihat Film →</RouterLink>
          <button
            v-if="isAdmin"
            type="button"
            class="button button-danger button-sm"
            @click="hapusGenre(g)"
          >
            Hapus
          </button>
        </div>
      </article>
    </div>
  </section>
</template>
