<script setup lang="ts">
import { ref, watch } from 'vue'
import starIcon from '@/assets/icons/star.svg'

const props = defineProps<{ src: string | null; name: string | null }>()
const failed = ref(false)
watch(() => props.src, () => { failed.value = false })
</script>

<template>
  <div class="rocket-image">
    <img
      v-if="src && !failed"
      :src="src"
      :alt="name ? `${name} rocket` : 'Rocket'"
      @error="failed = true"
    >
    <div
      v-else
      class="rocket-image__placeholder"
      aria-label="Image unavailable"
    >
      <img
        class="placeholder-icon"
        :src="starIcon"
        alt=""
        aria-hidden="true"
      >
      <small>Image unavailable</small>
    </div>
  </div>
</template>

<style scoped>
.rocket-image {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #202a3c;
}
img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.rocket-image__placeholder {
  display: flex;
  height: 100%;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 8px;
  color: #aab7ca;
}
.rocket-image__placeholder .placeholder-icon {
  width: 32px;
  height: 32px;
}
</style>
