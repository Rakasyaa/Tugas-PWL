<script setup>
import { onMounted, ref } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { api } from "../services/api";
import { useAuth } from "../stores/auth";
import PosterImage from "../components/PosterImage.vue";
import StateMessage from "../components/StateMessage.vue";

const route = useRoute();
const { state, isLoggedIn, isAdmin } = useAuth();

const film = ref(null);
const loading = ref(true);
const error = ref("");

// State form ulasan (transaksi backend)
const rating = ref(9);
const komentar = ref("");
const ulasanError = ref("");
const ulasanSukses = ref("");
const mengirimUlasan = ref(false);

// State tombol watchlist
const watchlistPesan = ref("");
const watchlistError = ref("");
const menyimpanWatchlist = ref(false);

async function muatDetail() {
  loading.value = true;
  error.value = "";
  try {
    const res = await api(`/api/film/${route.params.id}`);
    film.value = res.data;
  } catch (err) {
    error.value = err.message;
    film.value = null;
  } finally {
    loading.value = false;
  }
}

async function kirimUlasan() {
  ulasanError.value = "";
  ulasanSukses.value = "";

  if (komentar.value.trim().length < 5) {
    ulasanError.value = "Komentar ulasan minimal 5 karakter.";
    return;
  }
  if (rating.value < 1 || rating.value > 10) {
    ulasanError.value = "Rating harus bernilai antara 1 hingga 10.";
    return;
  }

  mengirimUlasan.value = true;
  try {
    await api("/api/ulasan", {
      method: "POST",
      body: {
        filmId: film.value.id,
        rating: Number(rating.value),
        komentar: komentar.value.trim(),
      },
    });
    komentar.value = "";
    ulasanSukses.value = "Ulasan berhasil disimpan dan rating rata-rata film diperbarui.";
    await muatDetail();
  } catch (err) {
    ulasanError.value = err.message;
  } finally {
    mengirimUlasan.value = false;
  }
}

async function hapusUlasan(id) {
  ulasanError.value = "";
  ulasanSukses.value = "";
  try {
    await api(`/api/ulasan/${id}`, { method: "DELETE" });
    ulasanSukses.value = "Ulasan berhasil dihapus dan rating film diperbarui.";
    await muatDetail();
  } catch (err) {
    ulasanError.value = err.message;
  }
}

async function tambahKeWatchlist() {
  watchlistPesan.value = "";
  watchlistError.value = "";
  menyimpanWatchlist.value = true;
  try {
    await api("/api/watchlist", {
      method: "POST",
      body: {
        filmId: film.value.id,
        status: "INGIN_TONTON",
        catatan: `Ditambahkan dari halaman detail ${film.value.judul}`,
      },
    });
    watchlistPesan.value = "Film berhasil ditambahkan ke Watchlist Anda!";
  } catch (err) {
    watchlistError.value = err.message;
  } finally {
    menyimpanWatchlist.value = false;
  }
}

function bolehHapusUlasan(u) {
  if (!isLoggedIn.value) return false;
  return isAdmin.value || u.user?.id === state.user?.id;
}

onMounted(muatDetail);
</script>

<template>
  <section class="detail-layout">
    <RouterLink class="back-link" to="/film">← Kembali ke daftar film</RouterLink>

    <StateMessage
      v-if="loading"
      tipe="loading"
      judul="Memuat Detail Film"
      pesan="Mengambil informasi film, genre, dan ulasan penonton..."
    />
    <StateMessage
      v-else-if="error"
      tipe="error"
      judul="Film Tidak Dapat Dimuat"
      :pesan="error"
      @ulang="muatDetail"
    />

    <template v-else-if="film">
      <div class="panel">
        <div class="detail-hero">
          <div class="detail-poster">
            <PosterImage :src="film.posterUrl" :alt="`Poster film ${film.judul}`" loading="eager" />
          </div>

          <div>
            <p class="kicker">{{ film.kodeFilm }} • {{ film.fase }}</p>
            <h1 style="font-size: clamp(44px, 6vw, 68px); margin: 8px 0 12px">{{ film.judul }}</h1>
            <div class="genre-tags" style="margin-bottom: 16px">
              <RouterLink
                v-for="g in film.genres"
                :key="g.id"
                :to="`/film?genreId=${g.id}`"
                class="tag"
              >
                {{ g.nama }}
              </RouterLink>
            </div>
            <p style="color: #cbd5e1; line-height: 1.75; margin: 0">{{ film.sinopsis }}</p>

            <div class="detail-grid">
              <div class="detail-item">
                <small>Rating Rata-Rata</small>
                <strong class="rating-text">★ {{ Number(film.ratingRata || 0).toFixed(1) }} / 10</strong>
              </div>
              <div class="detail-item">
                <small>Jumlah Ulasan</small>
                <strong>{{ film.jumlahUlasan }} ulasan</strong>
              </div>
              <div class="detail-item">
                <small>Sutradara</small>
                <strong>{{ film.sutradara }}</strong>
              </div>
              <div class="detail-item">
                <small>Tahun & Durasi</small>
                <strong>{{ film.tahun }} • {{ film.durasiMenit }} menit</strong>
              </div>
            </div>

            <div class="actions-row">
              <button
                v-if="isLoggedIn"
                type="button"
                class="button"
                :disabled="menyimpanWatchlist"
                @click="tambahKeWatchlist"
              >
                {{ menyimpanWatchlist ? "Menyimpan..." : "+ Tambah ke Watchlist" }}
              </button>
              <RouterLink v-else class="button button-secondary" to="/login">
                Login untuk Simpan Watchlist & Ulasan
              </RouterLink>
              <RouterLink v-if="isAdmin" class="button button-secondary" to="/admin/film">
                Kelola di Panel Admin
              </RouterLink>
            </div>

            <div v-if="watchlistPesan" class="alert alert-success" style="margin-top: 14px">
              {{ watchlistPesan }}
              <RouterLink to="/watchlist" style="text-decoration: underline; margin-left: 6px">
                Buka Watchlist
              </RouterLink>
            </div>
            <div v-if="watchlistError" class="alert alert-error" style="margin-top: 14px">
              {{ watchlistError }}
            </div>
          </div>
        </div>
      </div>

      <div class="split-section">
        <!-- Daftar Ulasan -->
        <div class="panel">
          <div class="section-heading" style="margin-bottom: 16px">
            <div>
              <p class="kicker">Review Penonton</p>
              <h2 style="font-size: 34px">Ulasan ({{ film.ulasan?.length ?? 0 }})</h2>
            </div>
          </div>

          <div v-if="!film.ulasan || film.ulasan.length === 0" class="state-box" style="padding: 32px">
            <p style="margin: 0; color: var(--muted)">
              Belum ada ulasan untuk film ini. Jadilah yang pertama memberikan ulasan!
            </p>
          </div>

          <div v-else class="review-list">
            <article v-for="u in film.ulasan" :key="u.id" class="review-card">
              <div class="review-head">
                <div>
                  <strong>{{ u.user?.nama || "Pengguna" }}</strong>
                  <span class="role-pill" :class="{ admin: u.user?.role === 'ADMIN' }" style="margin-left: 8px">
                    {{ u.user?.role }}
                  </span>
                </div>
                <div style="display: flex; align-items: center; gap: 10px">
                  <span class="rating-text">★ {{ u.rating }}/10</span>
                  <button
                    v-if="bolehHapusUlasan(u)"
                    type="button"
                    class="button button-danger button-sm"
                    @click="hapusUlasan(u.id)"
                  >
                    Hapus
                  </button>
                </div>
              </div>
              <p style="margin: 0; color: #cbd5e1; line-height: 1.6; font-size: 14px">{{ u.komentar }}</p>
            </article>
          </div>
        </div>

        <!-- Form Ulasan -->
        <div class="panel">
          <p class="kicker">Transaksi Rating</p>
          <h2 style="font-size: 34px; margin-bottom: 12px">Tulis Ulasan</h2>

          <div v-if="!isLoggedIn" class="alert alert-info">
            Silakan <RouterLink to="/login" style="text-decoration: underline">login</RouterLink>
            terlebih dahulu untuk memberikan rating dan ulasan.
          </div>

          <form v-else class="form-stack" @submit.prevent="kirimUlasan" novalidate>
            <div v-if="ulasanError" class="alert alert-error" role="alert">{{ ulasanError }}</div>
            <div v-if="ulasanSukses" class="alert alert-success" role="status">{{ ulasanSukses }}</div>

            <div class="field">
              <label for="rating-input">Rating (1 – 10)</label>
              <select id="rating-input" v-model.number="rating" class="select">
                <option v-for="n in 10" :key="n" :value="11 - n">★ {{ 11 - n }} / 10</option>
              </select>
            </div>

            <div class="field">
              <label for="komentar-input">Komentar Ulasan</label>
              <textarea
                id="komentar-input"
                v-model="komentar"
                class="textarea"
                placeholder="Bagaimana pendapat Anda tentang alur cerita, akting, atau visual film ini?"
                required
              ></textarea>
            </div>

            <button type="submit" class="button" :disabled="mengirimUlasan">
              {{ mengirimUlasan ? "Menyimpan Ulasan..." : "Simpan Ulasan" }}
            </button>
          </form>
        </div>
      </div>
    </template>
  </section>
</template>
