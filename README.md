# 🌤️ Weather App

Vue.js 3 va **Open-Meteo** (bepul, API kalitisiz) ob-havo API'si orqali qurilgan zamonaviy ob-havo ilovasi.

## Xususiyatlari

- 🔍 Dunyo bo'ylab istalgan shaharni qidirish (geocoding)
- 📍 Joriy joylashuv bo'yicha ob-havo (geolocation)
- 🌡️ Joriy harorat, his qilinadigan harorat, namlik, shamol tezligi
- ⏰ 24 soatlik prognoz
- 📅 7 kunlik prognoz
- 🎨 Ob-havo holatiga qarab o'zgaruvchi fon dizayni
- 📱 Mobil qurilmalarga moslashgan (responsive)

## Texnologiyalar

- [Vue 3](https://vuejs.org/) (Composition API + `<script setup>`)
- [Vite](https://vitejs.dev/)
- [Open-Meteo API](https://open-meteo.com/) — ob-havo va geocoding uchun (API kaliti talab qilinmaydi)

## O'rnatish

```bash
# Repozitoriyani klonlash
git clone <repo-url>
cd weather-app

# Paketlarni o'rnatish
npm install

# Development serverni ishga tushirish
npm run dev
```

Ilova `http://localhost:5173` manzilida ochiladi.

## Production uchun build

```bash
npm run build
npm run preview
```

## Loyiha tuzilishi

```
src/
├── components/
│   ├── CitySearch.vue       # Shahar qidirish (geocoding)
│   ├── CurrentWeather.vue   # Joriy ob-havo kartasi
│   ├── HourlyForecast.vue   # 24 soatlik prognoz
│   └── DailyForecast.vue    # 7 kunlik prognoz
├── composables/
│   └── useWeather.js        # API bilan ishlash logikasi
├── App.vue                  # Asosiy komponent
└── main.js                  # Ilova kirish nuqtasi
```

## API haqida

Bu loyiha [Open-Meteo](https://open-meteo.com/) dan foydalanadi:
- **Forecast API** — joriy, soatlik va kunlik ob-havo ma'lumotlari
- **Geocoding API** — shahar nomi bo'yicha koordinatalarni topish
- **Reverse Geocoding API** — koordinatalar bo'yicha joy nomini topish

API mutlaqo bepul va kalit talab qilmaydi.

## Litsenziya

MIT
