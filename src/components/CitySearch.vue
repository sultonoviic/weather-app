<script setup>
import { ref } from 'vue'

const emit = defineEmits(['select-city'])

const query = ref('')
const results = ref([])
const loading = ref(false)
const showResults = ref(false)
let debounceTimer = null

async function searchCities() {
  if (query.value.trim().length < 2) {
    results.value = []
    showResults.value = false
    return
  }

  loading.value = true
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query.value)}&count=6&language=uz&format=json`
    )
    const data = await res.json()
    results.value = data.results || []
    showResults.value = true
  } catch (e) {
    console.error('Qidiruvda xatolik:', e)
    results.value = []
  } finally {
    loading.value = false
  }
}

function onInput() {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(searchCities, 400)
}

function selectCity(city) {
  emit('select-city', {
    name: city.name,
    country: city.country,
    admin1: city.admin1,
    latitude: city.latitude,
    longitude: city.longitude
  })
  query.value = ''
  results.value = []
  showResults.value = false
}

function closeResults() {
  setTimeout(() => { showResults.value = false }, 200)
}
</script>

<template>
  <div class="city-search">
    <div class="search-box">
      <span class="search-icon">🔍</span>
      <input
        v-model="query"
        @input="onInput"
        @focus="showResults = results.length > 0"
        @blur="closeResults"
        type="text"
        placeholder="Shahar qidirish..."
        class="search-input"
      />
      <span v-if="loading" class="spinner"></span>
    </div>

    <div v-if="showResults && results.length > 0" class="results-dropdown">
      <button
        v-for="city in results"
        :key="city.id"
        class="result-item"
        @mousedown="selectCity(city)"
      >
        <span class="result-name">{{ city.name }}</span>
        <span class="result-detail">
          {{ [city.admin1, city.country].filter(Boolean).join(', ') }}
        </span>
      </button>
    </div>

    <div v-else-if="showResults && !loading" class="results-dropdown">
      <div class="no-results">Shahar topilmadi</div>
    </div>
  </div>
</template>

<style scoped>
.city-search {
  position: relative;
  width: 100%;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 10px 14px;
}

.search-icon {
  font-size: 14px;
  opacity: 0.8;
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  color: white;
  font-size: 15px;
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.spinner {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.results-dropdown {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  background: white;
  border-radius: 14px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  z-index: 20;
  max-height: 280px;
  overflow-y: auto;
}

.result-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding: 12px 16px;
  border: none;
  background: white;
  cursor: pointer;
  border-bottom: 1px solid #f1f5f9;
  text-align: left;
}

.result-item:last-child {
  border-bottom: none;
}

.result-item:hover {
  background: #f8fafc;
}

.result-name {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
}

.result-detail {
  font-size: 12px;
  color: #94a3b8;
  margin-top: 2px;
}

.no-results {
  padding: 16px;
  text-align: center;
  color: #94a3b8;
  font-size: 14px;
}
</style>
