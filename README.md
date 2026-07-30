# Weather App

A modern weather application built with Vue.js 3 and Open-Meteo API.  
The application provides real-time weather information, forecasts, and location-based weather data without requiring an API key.

## Features

- Search for any city worldwide using geocoding
- Get weather information based on current location
- Current temperature and feels-like temperature
- Humidity and wind speed information
- 24-hour weather forecast
- 7-day weather forecast
- Dynamic background based on weather conditions
- Fully responsive design for mobile and desktop devices

## Technologies

- Vue 3 (Composition API + `<script setup>`)
- Vite
- Open-Meteo API
- Modern responsive UI development

## Installation

Clone the repository:

```bash
git clone <repo-url>
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

## Production Build

Create a production build:

```bash
npm run build
```

Preview the production version:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── CitySearch.vue       # City search and geocoding
│   ├── CurrentWeather.vue   # Current weather display
│   ├── HourlyForecast.vue   # 24-hour forecast
│   └── DailyForecast.vue    # 7-day forecast
├── composables/
│   └── useWeather.js        # Weather API logic
├── App.vue                  # Main application component
└── main.js                  # Application entry point
```

## API Integration

This project uses Open-Meteo API:

- Forecast API  
  Provides current weather, hourly forecasts, and daily forecasts.

- Geocoding API  
  Finds city coordinates based on location names.

- Reverse Geocoding API  
  Converts coordinates into location information.

Open-Meteo is completely free and does not require an API key.

## License

MIT License