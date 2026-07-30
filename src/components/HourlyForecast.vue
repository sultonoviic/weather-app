<script setup>
const props = defineProps({
  hourly: { type: Object, required: true }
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

function getIcon(code) {
  return weatherIcons[code] || '🌡️'
}

function formatHour(isoString) {
  const date = new Date(isoString)
  const hour = date.getHours()
  return hour === new Date().getHours() && date.toDateString() === new Date().toDateString()
    ? 'Hozir'
    : `${hour}:00`
}

// Keyingi 24 soatni olish, joriy soatdan boshlab
const next24Hours = () => {
  const now = new Date()
  const currentIndex = props.hourly.time.findIndex(t => {
    const d = new Date(t)
    return d >= now
  })
  const startIdx = currentIndex === -1 ? 0 : currentIndex

  return props.hourly.time.slice(startIdx, startIdx + 24).map((time, i) => ({
    time,
    temp: props.hourly.temperature_2m[startIdx + i],
    code: props.hourly.weather_code[startIdx + i],
    precipitation: props.hourly.precipitation_probability[startIdx + i]
  }))
}
</script>

<template>
  <div class="hourly-forecast">
    <h3 class="section-title">24 soatlik prognoz</h3>
    <div class="hourly-scroll">
      <div v-for="(h, idx) in next24Hours()" :key="idx" class="hour-card">
        <span class="hour-time">{{ formatHour(h.time) }}</span>
        <span class="hour-icon">{{ getIcon(h.code) }}</span>
        <span class="hour-temp">{{ Math.round(h.temp) }}°</span>
        <span v-if="h.precipitation > 0" class="hour-rain">
          💧{{ h.precipitation }}%
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hourly-forecast {
  padding: 20px 16px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  margin: 0 0 12px 4px;
}

.hourly-scroll {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 8px;
  scrollbar-width: thin;
}

.hourly-scroll::-webkit-scrollbar {
  height: 4px;
}

.hourly-scroll::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

.hour-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  min-width: 60px;
  padding: 14px 8px;
  background: white;
  border-radius: 14px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  flex-shrink: 0;
}

.hour-time {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
}

.hour-icon {
  font-size: 24px;
}

.hour-temp {
  font-size: 15px;
  font-weight: 700;
  color: #1e293b;
}

.hour-rain {
  font-size: 10px;
  color: #3b82f6;
  font-weight: 600;
}
</style>
