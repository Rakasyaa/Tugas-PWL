<script setup>
import { onMounted, ref } from "vue";
import { RouterLink } from "vue-router";
import { api } from "../services/api";
import PosterImage from "../components/PosterImage.vue";
import StateMessage from "../components/StateMessage.vue";

const daftar = ref([]);
const loading = ref(true);
const error = ref("");
const info = ref("");

const opsiStatus = [
  { value: "INGIN_TONTON", label: "Ingin Ditonton" },
  { value: "SEDANG_TONTON", label: "Sedang Ditonton" },
  { value: "SUDAH_TONTON", label: "Sudah Ditonton" },
];

async function muatWatchlist() {
  loading.value = true;
  error.value = "";
  try {
    const res = await api("/api/watchlist");
    daftar.value = res.data ?? [];
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

async function simpanPerubahan(item) {
  info.value = "";
  error.value = "";
  try {
    await api(`/api/watchlist/${item.id}`, {
      method: "PATCH",
      body: {
        status: item.status,
        catatan: item.catatan ?? "",
      },
    });
    info.value = `Status "${item.film.judul}" berhasil diperbarui.`;
  } catch (err) {
    error.value = err.message;
  }
}

async function hapusItem(item) {
  info.value = "";
  error.value = "";
  try {
    await api(`/api/watchlist/${item.id}`, { method: "DELETE" });
    daftar.value = daftar.value.filter((x) => x.id !== item.id);
    info.value = `"${item.film.judul}" dihapus dari watchlist.`;
  } catch (err) {
    error.value = err.message;
  }
}

onMounted(muatWatchlist);
</script>

<template>
  <section>
    <div class="section-heading">
      <div>
        <p class="kicker">Daftar Tonton Pribadi</p>
        <h1 style="font-size: clamp(46px, 6vw, 66px); margin: 6px 0 0">Watchlist Saya</h1>
      </div>
      <RouterLink class="button button-secondary" to="/film">+ Cari Film Lain</RouterLink>
    </div>

    <div v-if="info" class="alert alert-success" role="status">{{ info }}</div>
    <div v-if="error && !loading" class="alert alert-error" role="alert">{{ error }}</div>

    <StateMessage
      v-if="loading"
      tipe="loading"
      judul="Memuat Watchlist"
      pesan="Mengambil daftar tonton pribadi Anda..."
    />
    <StateMessage
      v-else-if="error && daftar.length === 0"
      tipe="error"
      judul="Gagal Memuat Watchlist"
      :pesan="error"
      @ulang="muatWatchlist"
    />
    <div v-else-if="daftar.length === 0" class="state-box">
      <h2 style="font-size: 36px; margin-bottom: 8px">Watchlist Masih Kosong</h2>
      <p style="color: var(--muted); margin: 0 0 18px">
        Tambahkan film favorit dari halaman Detail Film untuk melacak progres tontonan Anda.
      </p>
      <RouterLink class="button" to="/film">Jelajahi Daftar Film</RouterLink>
    </div>

    <div v-else class="form-stack">
      <article v-for="item in daftar" :key="item.id" class="watchlist-card">
        <RouterLink :to="`/film/${item.film.id}`" class="watchlist-poster">
          <PosterImage :src="item.film.posterUrl" :alt="`Poster ${item.film.judul}`" />
        </RouterLink>

        <div class="form-stack" style="gap: 10px">
          <div style="display: flex; justify-content: space-between; align-items: start; gap: 12px; flex-wrap: wrap">
            <div>
              <RouterLink :to="`/film/${item.film.id}`">
                <h2 style="font-size: 30px">{{ item.film.judul }}</h2>
              </RouterLink>
              <p class="film-meta" style="margin: 2px 0 0">
                {{ item.film.tahun }} • {{ item.film.fase }} • ★ {{ Number(item.film.ratingRata || 0).toFixed(1) }}
              </p>
            </div>
            <button type="button" class="button button-danger button-sm" @click="hapusItem(item)">
              Hapus
            </button>
          </div>

          <div class="form-grid-2">
            <div class="field">
              <label :for="`status-${item.id}`">Status Tonton</label>
              <select :id="`status-${item.id}`" v-model="item.status" class="select">
                <option v-for="op in opsiStatus" :key="op.value" :value="op.value">{{ op.label }}</option>
              </select>
            </div>
            <div class="field">
              <label :for="`catatan-${item.id}`">Catatan Pribadi</label>
              <input :id="`catatan-${item.id}`" v-model="item.catatan" class="input" placeholder="Catatan singkat..." />
            </div>
          </div>

          <div>
            <button type="button" class="button button-secondary button-sm" @click="simpanPerubahan(item)">
              Simpan Perubahan
            </button>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
