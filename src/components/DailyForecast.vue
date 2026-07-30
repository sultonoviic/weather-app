<script setup>
defineProps({
  daily: { type: Object, required: true }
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

const dayNames = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan']

function getIcon(code) {
  return weatherIcons[code] || '🌡️'
}

function formatDay(isoString, idx) {
  if (idx === 0) return 'Bugun'
  const date = new Date(isoString)
  return dayNames[date.getDay()]
}

function getMinMaxScale(min, max, globalMin, globalMax) {
  const range = globalMax - globalMin || 1
  const left = ((min - globalMin) / range) * 100
  const width = ((max - min) / range) * 100
  return { left: `${left}%`, width: `${width}%` }
}
</script>

<template>
  <div class="daily-forecast">
    <h3 class="section-title">7 kunlik prognoz</h3>
    <div class="daily-list">
      <div v-for="(time, idx) in daily.time" :key="idx" class="daily-row">
        <span class="day-name">{{ formatDay(time, idx) }}</span>
        <span class="day-icon">{{ getIcon(daily.weather_code[idx]) }}</span>
        <span v-if="daily.precipitation_probability_max[idx] > 10" class="day-rain">
          {{ daily.precipitation_probability_max[idx] }}%
        </span>
        <span v-else class="day-rain-empty"></span>
        <span class="temp-min">{{ Math.round(daily.temperature_2m_min[idx]) }}°</span>
        <div class="temp-bar-track">
          <div
            class="temp-bar-fill"
            :style="getMinMaxScale(
              daily.temperature_2m_min[idx],
              daily.temperature_2m_max[idx],
              Math.min(...daily.temperature_2m_min),
              Math.max(...daily.temperature_2m_max)
            )"
          ></div>
        </div>
        <span class="temp-max">{{ Math.round(daily.temperature_2m_max[idx]) }}°</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.daily-forecast {
  padding: 4px 16px 20px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  margin: 0 0 12px 4px;
}

.daily-list {
  background: white;
  border-radius: 16px;
  padding: 8px 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}

.daily-row {
  display: grid;
  grid-template-columns: 56px 32px 40px 24px 1fr 24px;
  align-items: center;
  gap: 10px;
  padding: 11px 0;
  border-bottom: 1px solid #f1f5f9;
}

.daily-row:last-child {
  border-bottom: none;
}

.day-name {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
}

.day-icon {
  font-size: 20px;
  text-align: center;
}

.day-rain {
  font-size: 11px;
  color: #3b82f6;
  font-weight: 600;
}

.day-rain-empty {
  display: inline-block;
}

.temp-min {
  font-size: 13px;
  color: #94a3b8;
  text-align: right;
}

.temp-bar-track {
  position: relative;
  height: 4px;
  background: #e2e8f0;
  border-radius: 2px;
}

.temp-bar-fill {
  position: absolute;
  height: 100%;
  background: linear-gradient(90deg, #60a5fa, #f97316);
  border-radius: 2px;
}

.temp-max {
  font-size: 13px;
  font-weight: 600;
  color: #1e293b;
  text-align: right;
}
</style>
