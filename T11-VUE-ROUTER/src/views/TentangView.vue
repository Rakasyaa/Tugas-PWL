<script setup>
import { filmAwal } from '../data/film'
</script>

<template>
  <section class="about-layout">
    <div class="about-badge" aria-label="Logo Marvel"><span>M</span></div>
    <div class="info-panel">
      <p class="kicker">About this project</p>
      <h1>Tentang</h1>
      <p>Aplikasi katalog film MCU ini dibuat sebagai tugas Front End Dasar untuk mempraktikkan Vue, Vue Router, dan tampilan data menggunakan v-for.</p>
      <div class="identity">
        <div class="identity-row"><span>Nama</span><strong>Rakasya Yoga Surya Pratama</strong></div>
        <div class="identity-row"><span>NIM</span><strong>F1D02310022</strong></div>
        <div class="identity-row"><span>Tema data</span><strong>Film Marvel Cinematic Universe</strong></div>
        <div class="identity-row"><span>Jumlah data</span><strong>{{ filmAwal.length }} film</strong></div>
      </div>
    </div>
  </section>
</template>
