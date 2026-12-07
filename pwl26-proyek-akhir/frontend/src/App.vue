<script setup>
import { onMounted } from "vue";
import { RouterLink, RouterView, useRouter } from "vue-router";
import { useAuth } from "./stores/auth";

const router = useRouter();
const { state, isLoggedIn, isAdmin, logout, sinkronProfil } = useAuth();

onMounted(() => {
  if (state.token) {
    sinkronProfil();
  }
});

function keluar() {
  logout();
  router.push("/login");
}
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <div class="container header-inner">
        <RouterLink class="brand" to="/">
          <span class="brand-mark" aria-hidden="true">M</span>
          <span>
            <strong>MARVEL</strong>
            <small>CINEMATIC UNIVERSE</small>
          </span>
        </RouterLink>

        <nav class="main-nav" aria-label="Navigasi utama">
          <RouterLink to="/" exact-active-class="active">Beranda</RouterLink>
          <RouterLink to="/film" active-class="active">Daftar Film</RouterLink>
          <RouterLink to="/genre" active-class="active">Genre</RouterLink>
          <RouterLink v-if="isLoggedIn" to="/watchlist" active-class="active">Watchlist</RouterLink>
          <RouterLink v-if="isAdmin" to="/admin/film" active-class="active">Kelola Film</RouterLink>
          <RouterLink to="/tentang" active-class="active">Tentang</RouterLink>

          <template v-if="isLoggedIn">
            <span class="nav-user">
              <span>{{ state.user?.nama?.split(" ")[0] }}</span>
              <span class="role-pill" :class="{ admin: isAdmin }">{{ state.user?.role }}</span>
            </span>
            <button type="button" class="nav-btn" @click="keluar">Keluar</button>
          </template>
          <template v-else>
            <RouterLink to="/login" active-class="active">Login</RouterLink>
            <RouterLink to="/register" active-class="active">Daftar</RouterLink>
          </template>
        </nav>
      </div>
    </header>

    <main class="container page-content">
      <RouterView />
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <span>MCU FILM CATALOG • FULL-STACK</span>
        <span>Rakasya Yoga Surya Pratama • F1D02310022</span>
        <span>EAS Pemrograman Web Lanjut • Universitas Mataram</span>
      </div>
    </footer>
  </div>
</template>
