<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import starIcon from '@/assets/icons/star.svg'
import plusIcon from '@/assets/icons/plus.svg'
import searchIcon from '@/assets/icons/search.svg'
import arrowRightIcon from '@/assets/icons/arrow-right.svg'
import arrowUpRightIcon from '@/assets/icons/arrow-up-right.svg'
import RocketForm from '@/components/RocketForm.vue'
import RocketImage from '@/components/RocketImage.vue'
import { useRocketStore } from '@/stores/rockets'
import type { NewRocket } from '@/types/rocket'

const store = useRocketStore()
const search = ref('')
const debouncedSearch = ref('')
const showForm = ref(false)
const notice = ref('')
const filteredRockets = computed(() => {
  const query = debouncedSearch.value.trim().toLocaleLowerCase()
  return store.rockets.value.filter(rocket => (rocket.name ?? '').toLocaleLowerCase().includes(query))
})

watch(search, (value, _previous, onCleanup) => {
  const timer = window.setTimeout(() => { debouncedSearch.value = value }, 300)
  onCleanup(() => window.clearTimeout(timer))
}, { flush: 'sync' })

function addRocket (rocket: NewRocket) {
  store.addRocket(rocket)
  search.value = ''
  debouncedSearch.value = ''
  showForm.value = false
  notice.value = `${rocket.name} was added to your collection.`
}

onMounted(() => {
  if (store.state.listStatus === 'idle') void store.loadRockets()
})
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
    <main class="container">
      <section class="hero">
        <div>
          <p class="eyebrow">
            THE ROCKET COLLECTION
          </p><h1>Explore the rockets<br><span>that reach beyond.</span></h1><p class="intro">
            Discover the vehicles built to take us further. Explore the SpaceX fleet and add your own rockets to the collection.
          </p>
        </div>
        <button
          class="button primary add-button"
          type="button"
          @click="showForm = !showForm"
        >
          <img
            v-if="!showForm"
            class="icon"
            :src="plusIcon"
            alt=""
            aria-hidden="true"
          >
          {{ showForm ? 'Close form' : 'Add rocket' }}
        </button>
      </section>
      <RocketForm
        v-if="showForm"
        @submit="addRocket"
        @cancel="showForm = false"
      />
      <p
        v-if="notice"
        class="notice"
        role="status"
      >
        {{ notice }}
      </p>
      <section aria-labelledby="collection-title">
        <div class="toolbar">
          <div>
            <p class="eyebrow">
              DISCOVER
            </p><h2 id="collection-title">
              Rocket collection <span class="count">{{ filteredRockets.length }}</span>
            </h2>
          </div><label class="search"><span class="sr-only">Search rockets by name</span><img
            class="icon"
            :src="searchIcon"
            alt=""
            aria-hidden="true"
          ><input
            v-model="search"
            type="search"
            placeholder="Search rockets..."
          ></label>
        </div>
        <div
          v-if="store.state.listStatus === 'loading'"
          class="state"
          role="status"
        >
          Loading rockets...
        </div>
        <div
          v-if="store.state.listStatus === 'error'"
          class="state"
          role="alert"
        >
          <p>We couldn't load the SpaceX rockets. Please try again.</p><button
            class="button secondary"
            type="button"
            @click="store.loadRockets()"
          >
            Retry
          </button>
        </div>
        <div
          v-if="filteredRockets.length"
          class="grid"
        >
          <RouterLink
            v-for="rocket in filteredRockets"
            :key="rocket.id"
            :to="`/rockets/${rocket.id}`"
            class="rocket-card"
          >
            <RocketImage
              :src="rocket.imageUrl"
              :name="rocket.name"
            />
            <div class="card-body">
              <div class="card-top">
                <p class="eyebrow">
                  {{ rocket.id.startsWith('local-') ? 'YOUR ROCKET' : 'SPACEX' }}
                </p><img
                  class="icon"
                  :src="arrowUpRightIcon"
                  alt=""
                  aria-hidden="true"
                >
              </div><h3>{{ rocket.name || 'Unnamed rocket' }}</h3><p class="description">
                {{ rocket.description || 'No description available.' }}
              </p><span class="card-link">View details <img
                class="icon"
                :src="arrowRightIcon"
                alt=""
                aria-hidden="true"
              ></span>
            </div>
          </RouterLink>
        </div>
        <div
          v-else-if="store.state.listStatus === 'success' || (debouncedSearch.trim() && store.state.localRockets.length)"
          class="state"
        >
          {{ debouncedSearch.trim() ? 'No rockets match your search.' : 'No rockets available yet.' }}
        </div>
      </section>
    </main>
    <footer class="footer">
      ORBIT / ROCKETS <span>Explore beyond the horizon.</span>
    </footer>
  </div>
</template>

<style scoped>
.hero {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 24px;
  padding: 64px 0 56px;
}
h1 {
  font-size: clamp(2.4rem, 5vw, 4.3rem);
  letter-spacing: -0.045em;
  line-height: 1.08;
  margin: 14px 0 20px;
}
h1 span {
  color: #9badc8;
}
.intro {
  color: #aab7ca;
  max-width: 570px;
  line-height: 1.7;
}
.add-button {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.icon {
  width: 18px;
  height: 18px;
  flex: none;
  vertical-align: middle;
}
.notice {
  color: #b9eac9;
  margin: 0 0 24px;
}
.toolbar {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 24px;
}
h2 {
  font-size: 1.5rem;
  margin-top: 6px;
}
.count {
  color: #91a1ba;
  font-size: 0.9rem;
  margin-left: 8px;
}
.search {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #aebbd0;
  background: #162033;
  border: 1px solid #35425a;
  border-radius: 8px;
  padding: 0 14px;
  width: 260px;
}
.search:focus-within {
  outline: 2px solid #b5caff;
  outline-offset: 3px;
}
.search span {
  font-size: 1.5rem;
}
.search input {
  width: 100%;
  padding: 12px 0;
  color: #fff;
  outline: 0;
  border: 0;
  background: transparent;
  font: inherit;
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}
.rocket-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: inherit;
  text-decoration: none;
  border: 1px solid #2e3a50;
  border-radius: 12px;
  background: #162033;
  transition:
    transform 0.2s,
    border-color 0.2s;
}
.rocket-card:hover {
  transform: translateY(-4px);
  border-color: #7899ed;
}
.card-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 20px;
  overflow-wrap: anywhere;
}
.card-top {
  display: flex;
  justify-content: space-between;
  color: #a9b9d1;
}
.card-body h3 {
  font-size: 1.25rem;
  margin: 8px 0;
}
.description {
  color: #aab7ca;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.card-link {
  color: #a8c0ff;
  font-size: 0.875rem;
  font-weight: 600;
  margin-top: auto;
  padding-top: 20px;
}
@media (max-width: 900px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 600px) {
  .hero,
  .toolbar {
    align-items: stretch;
    flex-direction: column;
  }
  .hero {
    padding: 42px 0;
  }
  .add-button {
    align-self: flex-start;
  }
  .search {
    width: 100%;
  }
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
