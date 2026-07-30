<script setup>
defineProps({
  data: { type: Object, required: true },
  cityName: { type: String, required: true }
})

const weatherIcons = {
  0: '☀️', 1: '🌤️', 2: '⛅', 3: '☁️',
  45: '🌫️', 48: '🌫️',
  51: '🌦️', 53: '🌦️', 55: '🌧️',
  61: '🌧️', 63: '🌧️', 65: '⛈️',
  71: '🌨️', 73: '🌨️', 75: '❄️',
  80: '🌦️', 81: '🌧️', 82: '⛈️',
  95: '⛈️', 96: '⛈️', 99: '⛈️'
}

const weatherDescriptions = {
  0: 'Ochiq osmon', 1: 'Deyarli ochiq', 2: 'Qisman bulutli', 3: 'Bulutli',
  45: 'Tuman', 48: 'Muzli tuman',
  51: 'Yengil yomg\'ir', 53: 'O\'rtacha yomg\'ir', 55: 'Kuchli yomg\'ir',
  61: 'Kam yomg\'ir', 63: 'Yomg\'ir', 65: 'Kuchli yomg\'ir',
  71: 'Kam qor', 73: 'Qor', 75: 'Kuchli qor',
  80: 'Yomg\'ir yog\'ishi', 81: 'Yomg\'ir', 82: 'Kuchli yomg\'ir',
  95: 'Momaqaldiroq', 96: 'Do\'l bilan momaqaldiroq', 99: 'Kuchli momaqaldiroq'
}

function getIcon(code) {
  return weatherIcons[code] || '🌡️'
}

function getDescription(code) {
  return weatherDescriptions[code] || 'Noma\'lum'
}
</script>

<template>
  <div class="current-weather">
    <h2 class="city-name">{{ cityName }}</h2>
    <div class="main-info">
      <span class="icon">{{ getIcon(data.weather_code) }}</span>
      <span class="temp">{{ Math.round(data.temperature_2m) }}°</span>
    </div>
    <p class="description">{{ getDescription(data.weather_code) }}</p>
    <p class="feels-like">His qilinadi: {{ Math.round(data.apparent_temperature) }}°</p>

    <div class="details-grid">
      <div class="detail-item">
        <span class="detail-icon">💧</span>
        <span class="detail-label">Namlik</span>
        <span class="detail-value">{{ data.relative_humidity_2m }}%</span>
      </div>
      <div class="detail-item">
        <span class="detail-icon">💨</span>
        <span class="detail-label">Shamol</span>
        <span class="detail-value">{{ Math.round(data.wind_speed_10m) }} km/s</span>
      </div>
      <div class="detail-item">
        <span class="detail-icon">🌧️</span>
        <span class="detail-label">Yog'ingarchilik</span>
        <span class="detail-value">{{ data.precipitation }} mm</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.current-weather {
  text-align: center;
  color: white;
  padding: 24px 16px;
}

.city-name {
  font-size: 24px;
  font-weight: 600;
  margin: 0 0 16px 0;
  letter-spacing: -0.02em;
}

.main-info {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.icon {
  font-size: 72px;
  line-height: 1;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.15));
}

.temp {
  font-size: 72px;
  font-weight: 300;
  letter-spacing: -0.03em;
}

.description {
  font-size: 18px;
  margin: 4px 0 0 0;
  opacity: 0.95;
  font-weight: 500;
}

.feels-like {
  font-size: 14px;
  margin: 4px 0 0 0;
  opacity: 0.75;
}

.details-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 28px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 16px;
}

.detail-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.detail-icon {
  font-size: 20px;
}

.detail-label {
  font-size: 11px;
  opacity: 0.8;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.detail-value {
  font-size: 15px;
  font-weight: 600;
}
</style>
