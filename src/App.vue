<script setup>
import { ref, onMounted } from 'vue'
import CurrentWeather from './components/CurrentWeather.vue'
import HourlyForecast from './components/HourlyForecast.vue'
import DailyForecast from './components/DailyForecast.vue'
import CitySearch from './components/CitySearch.vue'
import { useWeather } from './composables/useWeather.js'

const { weatherData, loading, error, fetchWeather } = useWeather()

const currentCity = ref({
  name: 'Toshkent',
  country: 'O\'zbekiston',
  latitude: 41.2995,
  longitude: 69.2401
})

const backgroundClass = ref('bg-clear')

function updateBackground(code, isDay = true) {
  if (code === 0 || code === 1) backgroundClass.value = isDay ? 'bg-clear' : 'bg-clear-night'
  else if (code === 2 || code === 3) backgroundClass.value = 'bg-cloudy'
  else if ([45, 48].includes(code)) backgroundClass.value = 'bg-foggy'
  else if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) backgroundClass.value = 'bg-rainy'
  else if ([71, 73, 75].includes(code)) backgroundClass.value = 'bg-snowy'
  else if ([95, 96, 99].includes(code)) backgroundClass.value = 'bg-stormy'
  else backgroundClass.value = 'bg-clear'
}

async function loadWeather(city) {
  currentCity.value = city
  const data = await fetchWeather(city.latitude, city.longitude)
  if (data) {
    const hour = new Date().getHours()
    updateBackground(data.current.weather_code, hour >= 6 && hour < 19)
  }
}

function handleCitySelect(city) {
  loadWeather(city)
}

function useMyLocation() {
  if (!navigator.geolocation) return

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords
      try {
        const res = await fetch(
          `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${latitude}&longitude=${longitude}&language=uz`
        )
        const data = await res.json()
        const place = data.results?.[0]
        loadWeather({
          name: place?.name || 'Joriy joylashuv',
          country: place?.country || '',
          latitude,
          longitude
        })
      } catch {
        loadWeather({
          name: 'Joriy joylashuv',
          country: '',
          latitude,
          longitude
        })
      }
    },
    (err) => {
      console.warn('Joylashuvni aniqlab bo\'lmadi:', err.message)
    }
  )
}

onMounted(() => {
  loadWeather(currentCity.value)
})
</script>

<template>
  <div class="app" :class="backgroundClass">
    <div class="container">
      <header class="header">
        <CitySearch @select-city="handleCitySelect" />
        <button class="location-btn" @click="useMyLocation" title="Joriy joylashuvni aniqlash">
          📍
        </button>
      </header>

      <div v-if="loading" class="state-message">
        <div class="loader"></div>
        <p>Yuklanmoqda...</p>
      </div>

      <div v-else-if="error" class="state-message error-message">
        <span class="error-icon">⚠️</span>
        <p>{{ error }}</p>
        <button class="retry-btn" @click="loadWeather(currentCity)">Qayta urinish</button>
      </div>

      <template v-else-if="weatherData">
        <CurrentWeather
          :data="weatherData.current"
          :city-name="[currentCity.name, currentCity.country].filter(Boolean).join(', ')"
        />

        <div class="content-card">
          <HourlyForecast :hourly="weatherData.hourly" />
          <DailyForecast :daily="weatherData.daily" />
        </div>
      </template>

      <footer class="footer">
        <p>Ma'lumot manbai: Open-Meteo API</p>
      </footer>
    </div>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

.app {
  min-height: 100vh;
  transition: background 0.6s ease;
}

.bg-clear {
  background: linear-gradient(160deg, #4facfe 0%, #00c6fb 100%);
}

.bg-clear-night {
  background: linear-gradient(160deg, #0f2027 0%, #203a43 50%, #2c5364 100%);
}

.bg-cloudy {
  background: linear-gradient(160deg, #757f9a 0%, #a6b3c4 100%);
}

.bg-foggy {
  background: linear-gradient(160deg, #8e9eab 0%, #c2c9d1 100%);
}

.bg-rainy {
  background: linear-gradient(160deg, #4b6cb7 0%, #364a6e 100%);
}

.bg-snowy {
  background: linear-gradient(160deg, #8ec5fc 0%, #e0c3fc 100%);
}

.bg-stormy {
  background: linear-gradient(160deg, #2c3e50 0%, #1a1a2e 100%);
}

.container {
  max-width: 480px;
  margin: 0 auto;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 20px 16px 8px;
}

.location-btn {
  flex-shrink: 0;
  width: 42px;
  height: 42px;
  border: none;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.location-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.state-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 80px 20px;
  color: white;
  text-align: center;
}

.loader {
  width: 36px;
  height: 36px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error-icon {
  font-size: 40px;
}

.retry-btn {
  margin-top: 8px;
  padding: 10px 20px;
  border: none;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.25);
  color: white;
  font-weight: 600;
  cursor: pointer;
}

.retry-btn:hover {
  background: rgba(255, 255, 255, 0.35);
}

.content-card {
  background: #f1f5f9;
  border-radius: 28px 28px 0 0;
  flex: 1;
  margin-top: 12px;
  padding-top: 8px;
}

.footer {
  text-align: center;
  padding: 16px;
  background: #f1f5f9;
}

.footer p {
  font-size: 11px;
  color: #94a3b8;
}
</style>
