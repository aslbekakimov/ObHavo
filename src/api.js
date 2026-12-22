import { cachedFetch } from "./cache.js";

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

export async function findPlaces(query) {
  const url = `${GEO_URL}?name=${encodeURIComponent(query)}&count=5&language=en`;
  const { data } = await cachedFetch(url, 24 * 60 * 60 * 1000); // 24 soat
  return data.results || [];
}

export function getWeather(place) {
  const url = `${WEATHER_URL}?latitude=${place.latitude}&longitude=${place.longitude}`
    + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m"
    + "&daily=weather_code,temperature_2m_max,temperature_2m_min"
    + "&timezone=auto&forecast_days=7";
  return cachedFetch(url, 10 * 60 * 1000); // 10 daqiqa
}

export const placeName = (p) => [p.name, p.admin1, p.country].filter(Boolean).join(", ");

export function describe(code) {
  if (code === 0) return "☀️ Ochiq";
  if (code <= 2) return "🌤 Qisman bulutli";
  if (code === 3) return "☁️ Bulutli";
  if (code <= 48) return "🌫 Tuman";
  if (code <= 57) return "🌦 Mayda yomg'ir";
  if (code <= 67) return "🌧 Yomg'ir";
  if (code <= 77) return "❄️ Qor";
  if (code <= 82) return "🌧 Jala";
  if (code <= 86) return "🌨 Qor yog'ishi";
  return "⛈ Momaqaldiroq";
}
