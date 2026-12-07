<script setup>
defineProps({
  tipe: { type: String, required: true }, // 'loading' | 'kosong' | 'error'
  judul: { type: String, default: "" },
  pesan: { type: String, default: "" },
});

defineEmits(["ulang"]);
</script>

<template>
  <div class="state-box" :role="tipe === 'error' ? 'alert' : 'status'">
    <div v-if="tipe === 'loading'" class="spinner" aria-hidden="true"></div>
    <h2 v-if="judul" style="font-size: 34px; margin-bottom: 8px">{{ judul }}</h2>
    <p style="margin: 0 auto; max-width: 480px; color: var(--muted); line-height: 1.6">{{ pesan }}</p>
    <div v-if="tipe === 'error'" style="margin-top: 16px">
      <button type="button" class="button button-secondary" @click="$emit('ulang')">Coba Lagi</button>
    </div>
  </div>
</template>
