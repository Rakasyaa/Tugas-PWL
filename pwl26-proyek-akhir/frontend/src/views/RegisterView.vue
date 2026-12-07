<script setup>
import { ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { useAuth } from "../stores/auth";

const router = useRouter();
const { register } = useAuth();

const nama = ref("");
const email = ref("");
const password = ref("");
const konfirmasi = ref("");
const error = ref("");
const sukses = ref("");
const loading = ref(false);

async function submitRegister() {
  error.value = "";
  sukses.value = "";

  if (nama.value.trim().length < 2) {
    error.value = "Nama lengkap minimal 2 karakter.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    error.value = "Format email tidak valid.";
    return;
  }
  if (password.value.length < 6) {
    error.value = "Password minimal 6 karakter.";
    return;
  }
  if (password.value !== konfirmasi.value) {
    error.value = "Konfirmasi password tidak cocok.";
    return;
  }

  loading.value = true;
  try {
    await register({
      nama: nama.value.trim(),
      email: email.value.trim(),
      password: password.value,
    });
    sukses.value = "Pendaftaran berhasil! Mengarahkan ke halaman login...";
    setTimeout(() => router.push("/login"), 1000);
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <section class="auth-wrap">
    <div class="panel">
      <p class="kicker">Akun Baru</p>
      <h1 style="font-size: 56px; margin: 6px 0 8px">Daftar</h1>
      <p style="color: var(--muted); margin: 0 0 20px; font-size: 14px">
        Buat akun MEMBER untuk menyimpan daftar watchlist dan menulis ulasan film MCU.
      </p>

      <div v-if="error" class="alert alert-error" role="alert">{{ error }}</div>
      <div v-if="sukses" class="alert alert-success" role="status">{{ sukses }}</div>

      <form class="form-stack" @submit.prevent="submitRegister" novalidate>
        <div class="field">
          <label for="reg-nama">Nama Lengkap</label>
          <input id="reg-nama" v-model="nama" class="input" placeholder="Nama lengkap Anda" required />
        </div>

        <div class="field">
          <label for="reg-email">Email</label>
          <input
            id="reg-email"
            v-model="email"
            type="email"
            class="input"
            autocomplete="email"
            placeholder="nama@email.com"
            required
          />
        </div>

        <div class="field">
          <label for="reg-password">Password</label>
          <input
            id="reg-password"
            v-model="password"
            type="password"
            class="input"
            autocomplete="new-password"
            placeholder="Minimal 6 karakter"
            required
          />
        </div>

        <div class="field">
          <label for="reg-konfirmasi">Konfirmasi Password</label>
          <input
            id="reg-konfirmasi"
            v-model="konfirmasi"
            type="password"
            class="input"
            autocomplete="new-password"
            placeholder="Ulangi password"
            required
          />
        </div>

        <button type="submit" class="button" :disabled="loading">
          {{ loading ? "Mendaftar..." : "Buat Akun" }}
        </button>
      </form>

      <p style="margin: 18px 0 0; font-size: 14px; color: var(--muted)">
        Sudah punya akun?
        <RouterLink to="/login" style="color: #f87171; font-weight: 600">Login sekarang</RouterLink>
      </p>
    </div>
  </section>
</template>
