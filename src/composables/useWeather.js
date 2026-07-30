import { ref } from 'vue'

const WEATHER_API = 'https://api.open-meteo.com/v1/forecast'

export function useWeather() {
  const weatherData = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function fetchWeather(latitude, longitude) {
    loading.value = true
    error.value = null

    const params = new URLSearchParams({
      latitude,
      longitude,
      current: [
        'temperature_2m',
        'relative_humidity_2m',
        'apparent_temperature',
        'precipitation',
        'weather_code',
        'wind_speed_10m'
      ].join(','),
      hourly: [
        'temperature_2m',
        'weather_code',
        'precipitation_probability'
      ].join(','),
      daily: [
        'weather_code',
        'temperature_2m_max',
        'temperature_2m_min',
        'precipitation_probability_max'
      ].join(','),
      timezone: 'auto',
      forecast_days: 7
    })

    try {
      const res = await fetch(`${WEATHER_API}?${params}`)
      if (!res.ok) throw new Error('Ob-havo ma\'lumotlarini olishda xatolik')
      const data = await res.json()
      weatherData.value = data
      return data
    } catch (e) {
      error.value = e.message || 'Noma\'lum xatolik yuz berdi'
      throw e
    } finally {
      loading.value = false
    }
  }

  return {
    weatherData,
    loading,
    error,
    fetchWeather
  }
}
