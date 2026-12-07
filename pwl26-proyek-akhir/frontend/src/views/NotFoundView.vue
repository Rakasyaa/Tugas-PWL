<script setup>
import { RouterLink } from "vue-router";
</script>

<template>
  <section class="state-box" style="margin-top: 24px">
    <p class="kicker">Error 404</p>
    <h1 style="font-size: 76px; margin: 10px auto">Halaman Tidak Ditemukan</h1>
    <p style="color: var(--muted); max-width: 460px; margin: 0 auto 22px">
      Maaf, alamat halaman yang Anda buka tidak tersedia di aplikasi MCU Film Catalog.
    </p>
    <RouterLink class="button" to="/">Kembali ke Beranda</RouterLink>
  </section>
</template>
