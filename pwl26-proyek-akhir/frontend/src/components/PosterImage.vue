<script setup>
import { computed, ref, watch } from "vue";
import { resolvePosterUrl } from "../services/api";

const props = defineProps({
  src: { type: String, default: "" },
  alt: { type: String, required: true },
  loading: { type: String, default: "lazy" },
});

const mode = ref("api");

watch(
  () => props.src,
  () => {
    mode.value = "api";
  },
);

const resolvedSrc = computed(() => {
  if (!props.src) return "";
  if (mode.value === "api") return resolvePosterUrl(props.src);
  if (mode.value === "local" && props.src.startsWith("/posters/")) return props.src;
  return "";
});

function onError() {
  if (mode.value === "api" && props.src?.startsWith("/posters/")) {
    mode.value = "local";
  } else {
    mode.value = "fallback";
  }
}
</script>

<template>
  <img
    v-if="resolvedSrc && mode !== 'fallback'"
    :src="resolvedSrc"
    :alt="alt"
    :loading="loading"
    @error="onError"
  />
  <div v-else class="poster-fallback" role="img" :aria-label="alt">
    <span>{{ alt }}</span>
  </div>
</template>
