<script setup lang="ts">
import { reactive, ref } from 'vue'
import closeIcon from '@/assets/icons/close.svg'
import type { NewRocket } from '@/types/rocket'

const emit = defineEmits<{ submit: [rocket: NewRocket]; cancel: [] }>()
const form = reactive({ name: '', description: '', imageUrl: '', launchCost: '', country: '', firstFlight: '' })
const error = ref('')

function submit () {
  if (!form.name.trim()) {
    error.value = 'Please enter a rocket name.'
    return
  }
  if (form.launchCost && (!Number.isFinite(Number(form.launchCost)) || Number(form.launchCost) < 0)) {
    error.value = 'Launch cost must be zero or greater.'
    return
  }
  error.value = ''
  emit('submit', {
    name: form.name.trim(),
    description: form.description.trim() || null,
    imageUrl: form.imageUrl.trim() || null,
    launchCost: form.launchCost === '' ? null : Number(form.launchCost),
    country: form.country.trim() || null,
    firstFlight: form.firstFlight || null,
  })
}
</script>

<template>
  <form
    class="form"
    @submit.prevent="submit"
  >
    <div class="form-heading">
      <div>
        <p class="eyebrow">
          YOUR COLLECTION
        </p><h2>Add a rocket</h2>
      </div>
      <button
        type="button"
        class="close"
        aria-label="Close form"
        @click="emit('cancel')"
      >
        <img
          :src="closeIcon"
          alt=""
          aria-hidden="true"
        >
      </button>
    </div>
    <p class="muted">
      Add a rocket to this session. Only the name is required.
    </p>
    <div class="fields">
      <label class="wide">Rocket name <span>(required)</span><input
        v-model="form.name"
        maxlength="120"
        required
        placeholder="e.g. Falcon 9"
      ></label>
      <label class="wide">Description <textarea
        v-model="form.description"
        rows="3"
        placeholder="Tell us about this rocket"
      /></label>
      <label class="wide">Image URL <input
        v-model="form.imageUrl"
        type="url"
        placeholder="https://..."
      ></label>
      <label>Launch cost (USD) <input
        v-model="form.launchCost"
        type="number"
        min="0"
        step="any"
        placeholder="e.g. 67000000"
      ></label>
      <label>Country <input
        v-model="form.country"
        placeholder="e.g. USA"
      ></label>
      <label>First flight <input
        v-model="form.firstFlight"
        type="date"
      ></label>
    </div>
    <p
      v-if="error"
      class="error"
      role="alert"
    >
      {{ error }}
    </p>
    <div class="form-actions">
      <button
        class="button secondary"
        type="button"
        @click="emit('cancel')"
      >
        Cancel
      </button><button
        class="button primary"
        type="submit"
      >
        Add rocket
      </button>
    </div>
  </form>
</template>

<style scoped>
.form {
  background: #162033;
  border: 1px solid #35425a;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 32px;
}
.form-heading {
  display: flex;
  justify-content: space-between;
  align-items: start;
}
h2 {
  margin: 3px 0 8px;
  font-size: 1.4rem;
}
.close {
  border: 0;
  background: none;
  color: #afbdd0;
  font-size: 1.8rem;
  cursor: pointer;
  line-height: 1;
}
.close img {
  width: 22px;
  height: 22px;
  display: block;
}
.fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 22px;
}
label {
  display: grid;
  gap: 7px;
  color: #d9e1ee;
  font-size: 0.875rem;
  font-weight: 600;
}
label span {
  color: #9fbaff;
}
.wide {
  grid-column: 1 / -1;
}
input,
textarea {
  width: 100%;
  border: 1px solid #40506a;
  border-radius: 8px;
  padding: 11px 12px;
  background: #101a2a;
  color: #f4f7fc;
  font: inherit;
  font-weight: 400;
}
textarea {
  resize: vertical;
}
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 22px;
}
.error {
  color: #ffb4b4;
  margin-top: 12px;
}
@media (max-width: 600px) {
  .fields {
    grid-template-columns: 1fr;
  }
  .wide {
    grid-column: auto;
  }
}
</style>
