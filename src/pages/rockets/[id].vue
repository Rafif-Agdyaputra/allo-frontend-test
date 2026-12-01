<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import starIcon from '@/assets/icons/star.svg'
import arrowLeftIcon from '@/assets/icons/arrow-left.svg'
import RocketImage from '@/components/RocketImage.vue'
import { useRocketStore } from '@/stores/rockets'

const route = useRoute()
const store = useRocketStore()
const id = computed(() => String(route.params.id))
const rocket = computed(() => store.state.selectedRocket)
const formattedCost = computed(() => rocket.value?.launchCost == null ? 'Not available' : new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(rocket.value.launchCost))
const formattedDate = computed(() => {
  const value = rocket.value?.firstFlight
  if (!value) return 'Not available'
  const date = new Date(`${value}T00:00:00Z`)
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(date)
})
watch(id, value => { void store.loadRocket(value) }, { immediate: true })
</script>

<template>
  <div class="page-shell">
    <header class="site-header">
      <RouterLink
        class="brand"
        to="/"
      >
        <img
          class="brand-mark"
          :src="starIcon"
          alt=""
          aria-hidden="true"
        > ORBIT <span class="brand-light">/ ROCKETS</span>
      </RouterLink><span class="header-note">SPACE EXPLORATION</span>
    </header>
    <main class="container detail-main">
      <RouterLink
        class="back"
        to="/"
      >
        <img
          class="back-icon"
          :src="arrowLeftIcon"
          alt=""
          aria-hidden="true"
        > Back to rockets
      </RouterLink>
      <div
        v-if="store.state.detailStatus === 'loading'"
        class="state"
        role="status"
      >
        Loading rocket details...
      </div>
      <div
        v-else-if="store.state.detailStatus === 'error'"
        class="state"
        role="alert"
      >
        <p>We couldn't load this rocket. It may no longer be available.</p><button
          class="button secondary"
          type="button"
          @click="store.loadRocket(id)"
        >
          Retry
        </button>
      </div>
      <article
        v-else-if="rocket"
        class="detail"
      >
        <div class="detail-image">
          <RocketImage
            :src="rocket.imageUrl"
            :name="rocket.name"
          />
        </div>
        <div class="detail-content">
          <p class="eyebrow">
            {{ rocket.id.startsWith('local-') ? 'YOUR ROCKET' : 'SPACEX' }} / ROCKET DETAILS
          </p><h1>{{ rocket.name || 'Unnamed rocket' }}</h1><p class="description">
            {{ rocket.description || 'No description available.' }}
          </p>
          <h2>At a glance</h2>
          <dl><div><dt>Launch cost</dt><dd>{{ formattedCost }}</dd></div><div><dt>Country</dt><dd>{{ rocket.country || 'Not available' }}</dd></div><div><dt>First flight</dt><dd>{{ formattedDate }}</dd></div></dl>
        </div>
      </article>
    </main>
    <footer class="footer">
      ORBIT / ROCKETS <span>Explore beyond the horizon.</span>
    </footer>
  </div>
</template>

<style scoped>
.back-icon {
  width: 18px;
  height: 18px;
  vertical-align: middle;
  margin-right: 6px;
}
.detail-main {
  padding-top: 40px;
}
.back {
  display: inline-block;
  color: #b6c8ec;
  text-decoration: none;
  margin-bottom: 36px;
}
.back:hover {
  text-decoration: underline;
}
.detail {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 48px;
  align-items: start;
}
.detail-image {
  overflow: hidden;
  border-radius: 14px;
  border: 1px solid #35425a;
}
.detail-content {
  min-width: 0;
  overflow-wrap: anywhere;
}
.detail-content h1 {
  font-size: clamp(2.5rem, 5vw, 4rem);
  letter-spacing: -0.04em;
  line-height: 1.1;
  margin: 12px 0 20px;
}
.description {
  color: #b0bed1;
  line-height: 1.75;
  white-space: pre-line;
}
.detail-content h2 {
  font-size: 1.2rem;
  margin: 36px 0 12px;
}
dl div {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 16px 0;
  border-bottom: 1px solid #303d52;
}
dt {
  color: #aab7ca;
}
dd {
  font-weight: 600;
  text-align: right;
}
@media (max-width: 800px) {
  .detail {
    grid-template-columns: 1fr;
    gap: 30px;
  }
}
</style>
