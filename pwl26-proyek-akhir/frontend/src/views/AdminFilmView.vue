<script setup>
import { onMounted, reactive, ref } from "vue";
import { api } from "../services/api";
import PosterImage from "../components/PosterImage.vue";
import StateMessage from "../components/StateMessage.vue";

const films = ref([]);
const genres = ref([]);
const posterLokal = ref([]);
const loading = ref(true);
const loadError = ref("");

const modeEditId = ref(null);
const menyimpan = ref(false);
const pesanSukses = ref("");
const pesanError = ref("");
const fieldErrors = reactive({});

const daftarFase = ["Phase One", "Phase Two", "Phase Three", "Phase Four", "Phase Five"];

const form = reactive({
  kodeFilm: "",
  judul: "",
  tahun: 2024,
  fase: "Phase Five",
  sutradara: "",
  durasiMenit: 120,
  sinopsis: "",
  posterUrl: "/posters/iron-man.jpg",
  genreIds: [],
});

function resetForm() {
  modeEditId.value = null;
  form.kodeFilm = "";
  form.judul = "";
  form.tahun = 2024;
  form.fase = "Phase Five";
  form.sutradara = "";
  form.durasiMenit = 120;
  form.sinopsis = "";
  form.posterUrl = posterLokal.value[0]?.url || "/posters/iron-man.jpg";
  form.genreIds = genres.value.length ? [genres.value[0].id] : [];
  Object.keys(fieldErrors).forEach((k) => delete fieldErrors[k]);
}

function mulaiEdit(film) {
  modeEditId.value = film.id;
  form.kodeFilm = film.kodeFilm;
  form.judul = film.judul;
  form.tahun = film.tahun;
  form.fase = film.fase;
  form.sutradara = film.sutradara;
  form.durasiMenit = film.durasiMenit;
  form.sinopsis = film.sinopsis;
  form.posterUrl = film.posterUrl;
  form.genreIds = film.genres.map((g) => g.id);
  pesanSukses.value = "";
  pesanError.value = "";
  Object.keys(fieldErrors).forEach((k) => delete fieldErrors[k]);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function validasiForm() {
  Object.keys(fieldErrors).forEach((k) => delete fieldErrors[k]);
  if (form.kodeFilm.trim().length < 2) fieldErrors.kodeFilm = "Kode film minimal 2 karakter (contoh: MCU-11).";
  if (form.judul.trim().length < 1) fieldErrors.judul = "Judul film wajib diisi.";
  if (Number(form.tahun) < 1980 || Number(form.tahun) > 2035) fieldErrors.tahun = "Tahun antara 1980–2035.";
  if (form.sutradara.trim().length < 2) fieldErrors.sutradara = "Nama sutradara wajib diisi.";
  if (Number(form.durasiMenit) < 30) fieldErrors.durasiMenit = "Durasi minimal 30 menit.";
  if (form.sinopsis.trim().length < 10) fieldErrors.sinopsis = "Sinopsis minimal 10 karakter.";
  if (!/^(\/posters\/[a-zA-Z0-9._-]+|https?:\/\/.+)$/.test(form.posterUrl.trim())) {
    fieldErrors.posterUrl = "Poster harus diawali /posters/... atau http(s)://...";
  }
  if (form.genreIds.length === 0) fieldErrors.genreIds = "Pilih minimal satu genre.";
  return Object.keys(fieldErrors).length === 0;
}

async function muatSemua() {
  loading.value = true;
  loadError.value = "";
  try {
    const [resFilm, resGenre, resPoster] = await Promise.all([
      api("/api/film"),
      api("/api/genre"),
      api("/api/posters"),
    ]);
    films.value = resFilm.data ?? [];
    genres.value = resGenre.data ?? [];
    posterLokal.value = resPoster.data ?? [];
    if (form.genreIds.length === 0 && genres.value.length) {
      form.genreIds = [genres.value[0].id];
    }
  } catch (err) {
    loadError.value = err.message;
  } finally {
    loading.value = false;
  }
}

async function simpanFilm() {
  pesanSukses.value = "";
  pesanError.value = "";
  if (!validasiForm()) return;

  menyimpan.value = true;
  const payload = {
    kodeFilm: form.kodeFilm.trim(),
    judul: form.judul.trim(),
    tahun: Number(form.tahun),
    fase: form.fase,
    sutradara: form.sutradara.trim(),
    durasiMenit: Number(form.durasiMenit),
    sinopsis: form.sinopsis.trim(),
    posterUrl: form.posterUrl.trim(),
    genreIds: form.genreIds.map(Number),
  };

  try {
    if (modeEditId.value) {
      await api(`/api/film/${modeEditId.value}`, { method: "PUT", body: payload });
      pesanSukses.value = `Film "${payload.judul}" berhasil diperbarui.`;
    } else {
      await api("/api/film", { method: "POST", body: payload });
      pesanSukses.value = `Film baru "${payload.judul}" berhasil ditambahkan.`;
    }
    resetForm();
    await muatSemua();
  } catch (err) {
    pesanError.value = err.message;
  } finally {
    menyimpan.value = false;
  }
}

async function hapusFilm(film) {
  if (!window.confirm(`Yakin ingin menghapus film "${film.judul}" beserta ulasannya?`)) return;
  pesanSukses.value = "";
  pesanError.value = "";
  try {
    await api(`/api/film/${film.id}`, { method: "DELETE" });
    pesanSukses.value = `Film "${film.judul}" berhasil dihapus.`;
    await muatSemua();
  } catch (err) {
    pesanError.value = err.message;
  }
}

onMounted(muatSemua);
</script>

<template>
  <section>
    <div class="section-heading">
      <div>
        <p class="kicker">Panel Otorisasi Role ADMIN</p>
        <h1 style="font-size: clamp(46px, 6vw, 66px); margin: 6px 0 0">Kelola Film</h1>
      </div>
      <p>Total {{ films.length }} film dalam database</p>
    </div>

    <div class="panel" style="margin-bottom: 28px">
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 14px">
        <div>
          <p class="kicker">{{ modeEditId ? `Mode Edit #${modeEditId}` : "Tambah Koleksi" }}</p>
          <h2 style="font-size: 34px">{{ modeEditId ? "Ubah Data Film" : "Tambah Film Baru" }}</h2>
        </div>
        <button v-if="modeEditId" type="button" class="button button-secondary button-sm" @click="resetForm">
          Batal Edit
        </button>
      </div>

      <div v-if="pesanError" class="alert alert-error" role="alert">{{ pesanError }}</div>
      <div v-if="pesanSukses" class="alert alert-success" role="status">{{ pesanSukses }}</div>

      <form class="form-stack" @submit.prevent="simpanFilm" novalidate>
        <div class="split-section" style="margin-top: 0; grid-template-columns: 1fr 220px">
          <div class="form-stack">
            <div class="form-grid-2">
              <div class="field">
                <label for="kode-film">Kode Film</label>
                <input id="kode-film" v-model="form.kodeFilm" class="input" placeholder="MCU-11" />
                <span v-if="fieldErrors.kodeFilm" class="field-error">{{ fieldErrors.kodeFilm }}</span>
              </div>

              <div class="field">
                <label for="judul-film">Judul Film</label>
                <input id="judul-film" v-model="form.judul" class="input" placeholder="Contoh: Ant-Man" />
                <span v-if="fieldErrors.judul" class="field-error">{{ fieldErrors.judul }}</span>
              </div>
            </div>

            <div class="form-grid-2">
              <div class="field">
                <label for="tahun-film">Tahun Rilis</label>
                <input id="tahun-film" v-model.number="form.tahun" type="number" class="input" />
                <span v-if="fieldErrors.tahun" class="field-error">{{ fieldErrors.tahun }}</span>
              </div>

              <div class="field">
                <label for="fase-film">Fase MCU</label>
                <select id="fase-film" v-model="form.fase" class="select">
                  <option v-for="f in daftarFase" :key="f" :value="f">{{ f }}</option>
                </select>
              </div>
            </div>

            <div class="form-grid-2">
              <div class="field">
                <label for="sutradara-film">Sutradara</label>
                <input id="sutradara-film" v-model="form.sutradara" class="input" placeholder="Nama sutradara" />
                <span v-if="fieldErrors.sutradara" class="field-error">{{ fieldErrors.sutradara }}</span>
              </div>

              <div class="field">
                <label for="durasi-film">Durasi (Menit)</label>
                <input id="durasi-film" v-model.number="form.durasiMenit" type="number" class="input" />
                <span v-if="fieldErrors.durasiMenit" class="field-error">{{ fieldErrors.durasiMenit }}</span>
              </div>
            </div>

            <div class="form-grid-2">
              <div class="field">
                <label for="pilih-poster">Pilih Poster Lokal Tersedia</label>
                <select id="pilih-poster" v-model="form.posterUrl" class="select">
                  <option v-for="p in posterLokal" :key="p.url" :value="p.url">{{ p.nama }}</option>
                </select>
              </div>

              <div class="field">
                <label for="url-poster">Atau Path / URL Poster</label>
                <input
                  id="url-poster"
                  v-model="form.posterUrl"
                  class="input"
                  placeholder="/posters/iron-man.jpg atau https://..."
                />
                <span v-if="fieldErrors.posterUrl" class="field-error">{{ fieldErrors.posterUrl }}</span>
              </div>
            </div>

            <div class="field">
              <label>Pilih Genre (Banyak-ke-Banyak)</label>
              <div class="checkbox-grid">
                <label v-for="g in genres" :key="g.id" class="checkbox-pill">
                  <input v-model="form.genreIds" type="checkbox" :value="g.id" />
                  <span>{{ g.nama }}</span>
                </label>
              </div>
              <span v-if="fieldErrors.genreIds" class="field-error">{{ fieldErrors.genreIds }}</span>
            </div>

            <div class="field">
              <label for="sinopsis-film">Sinopsis</label>
              <textarea
                id="sinopsis-film"
                v-model="form.sinopsis"
                class="textarea"
                placeholder="Ringkasan cerita film..."
              ></textarea>
              <span v-if="fieldErrors.sinopsis" class="field-error">{{ fieldErrors.sinopsis }}</span>
            </div>
          </div>

          <div class="field">
            <label>Pratinjau Poster</label>
            <div class="poster-frame" style="border-radius: 10px; border: 1px solid var(--border)">
              <PosterImage :src="form.posterUrl" :alt="form.judul || 'Pratinjau Poster'" />
            </div>
          </div>
        </div>

        <div class="actions-row" style="margin-top: 6px">
          <button type="submit" class="button" :disabled="menyimpan">
            {{ menyimpan ? "Menyimpan..." : modeEditId ? "Perbarui Film" : "+ Tambah Film" }}
          </button>
        </div>
      </form>
    </div>

    <StateMessage
      v-if="loading"
      tipe="loading"
      judul="Memuat Tabel Film"
      pesan="Mengambil seluruh data film..."
    />
    <StateMessage
      v-else-if="loadError"
      tipe="error"
      judul="Gagal Memuat Tabel Film"
      :pesan="loadError"
      @ulang="muatSemua"
    />

    <div v-else class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Poster</th>
            <th>Kode</th>
            <th>Judul</th>
            <th>Tahun / Fase</th>
            <th>Genre</th>
            <th>Rating</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="f in films" :key="f.id">
            <td>
              <PosterImage :src="f.posterUrl" :alt="f.judul" class="thumb-poster" />
            </td>
            <td><strong>{{ f.kodeFilm }}</strong></td>
            <td>{{ f.judul }}</td>
            <td>{{ f.tahun }} • {{ f.fase }}</td>
            <td>
              <div class="genre-tags" style="margin: 0">
                <span v-for="g in f.genres" :key="g.id" class="tag">{{ g.nama }}</span>
              </div>
            </td>
            <td class="rating-text">★ {{ Number(f.ratingRata || 0).toFixed(1) }}</td>
            <td>
              <div style="display: flex; gap: 6px">
                <button type="button" class="button button-secondary button-sm" @click="mulaiEdit(f)">
                  Edit
                </button>
                <button type="button" class="button button-danger button-sm" @click="hapusFilm(f)">
                  Hapus
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
