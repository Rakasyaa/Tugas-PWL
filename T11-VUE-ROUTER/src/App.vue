<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <div class="container header-inner">
        <RouterLink class="brand" to="/">
          <span class="brand-mark">M</span>
          <span>
            <strong>MARVEL</strong>
            <small>CINEMATIC UNIVERSE</small>
          </span>
        </RouterLink>

        <nav class="main-nav" aria-label="Navigasi utama">
          <RouterLink to="/" exact-active-class="active">Beranda</RouterLink>
          <RouterLink to="/film" active-class="active">Daftar Film</RouterLink>
          <RouterLink to="/tentang" active-class="active">Tentang</RouterLink>
        </nav>
      </div>
    </header>

    <main class="container page-content">
      <RouterView />
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <span>MARVEL STUDIOS</span>
        <span>Rakasya Yoga • F1D02310022</span>
        <span>Tugas 11 • PWL Front End Dasar</span>
      </div>
    </footer>
  </div>
</template>
