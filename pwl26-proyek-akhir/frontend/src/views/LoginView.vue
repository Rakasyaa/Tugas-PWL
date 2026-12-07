<script setup>
import { ref } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import { useAuth } from "../stores/auth";

const router = useRouter();
const route = useRoute();
const { login } = useAuth();

const email = ref("");
const password = ref("");
const error = ref("");
const loading = ref(false);

function isiDemo(role) {
  if (role === "ADMIN") {
    email.value = "admin@mcufilm.test";
    password.value = "Admin123!";
  } else {
    email.value = "rakasya@mcufilm.test";
    password.value = "Member123!";
  }
}

async function submitLogin() {
  error.value = "";
  if (!email.value.trim() || !password.value) {
    error.value = "Email dan password wajib diisi.";
    return;
  }

  loading.value = true;
  try {
    await login({ email: email.value.trim(), password: password.value });
    const tujuan = typeof route.query.redirect === "string" ? route.query.redirect : "/film";
    router.push(tujuan);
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
      <p class="kicker">Autentikasi JWT</p>
      <h1 style="font-size: 56px; margin: 6px 0 8px">Login</h1>
      <p style="color: var(--muted); margin: 0 0 20px; font-size: 14px">
        Masuk untuk menulis ulasan, mengelola watchlist pribadi, atau mengakses panel admin.
      </p>

      <div v-if="error" class="alert alert-error" role="alert">{{ error }}</div>

      <form class="form-stack" @submit.prevent="submitLogin" novalidate>
        <div class="field">
          <label for="login-email">Email</label>
          <input
            id="login-email"
            v-model="email"
            type="email"
            class="input"
            autocomplete="email"
            placeholder="nama@email.com"
            required
          />
        </div>

        <div class="field">
          <label for="login-password">Password</label>
          <input
            id="login-password"
            v-model="password"
            type="password"
            class="input"
            autocomplete="current-password"
            placeholder="Masukkan password"
            required
          />
        </div>

        <button type="submit" class="button" :disabled="loading">
          {{ loading ? "Memproses..." : "Masuk" }}
        </button>
      </form>

      <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--border)">
        <p style="margin: 0 0 10px; font-size: 12px; color: var(--muted)">
          Akun demo cepat (untuk uji role ADMIN & MEMBER):
        </p>
        <div style="display: flex; gap: 8px; flex-wrap: wrap">
          <button type="button" class="button button-secondary button-sm" @click="isiDemo('ADMIN')">
            Isi Akun ADMIN
          </button>
          <button type="button" class="button button-secondary button-sm" @click="isiDemo('MEMBER')">
            Isi Akun MEMBER
          </button>
        </div>
      </div>

      <p style="margin: 18px 0 0; font-size: 14px; color: var(--muted)">
        Belum punya akun?
        <RouterLink to="/register" style="color: #f87171; font-weight: 600">Daftar di sini</RouterLink>
      </p>
    </div>
  </section>
</template>
