const express = require("express");
const axios = require("axios");
const NodeCache = require("node-cache");

const router = express.Router();
const cache = new NodeCache({ stdTTL: parseInt(process.env.CACHE_TTL) || 600 });

const BASE_URL = process.env.OPENWEATHER_BASE_URL;
const API_KEY = process.env.OPENWEATHER_API_KEY;

if (!API_KEY || API_KEY === "your_openweathermap_api_key_here") {
  console.warn("⚠️  WARNING: OPENWEATHER_API_KEY is not set in backend/.env");
}

async function fetchWeather(endpoint, params) {
  const response = await axios.get(`${BASE_URL}/${endpoint}`, {
    params: { ...params, appid: API_KEY, units: "metric" },
    timeout: 8000,
  });
  return response.data;
}

router.get("/current", async (req, res) => {
  const { city } = req.query;
  if (!city || !city.trim()) {
    return res.status(400).json({ error: "City name is required." });
  }

  const cacheKey = `current_${city.trim().toLowerCase()}`;
  const cached = cache.get(cacheKey);
  if (cached) return res.json({ ...cached, fromCache: true });

  try {
    const data = await fetchWeather("weather", { q: city.trim() });
    const result = {
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      windSpeed: data.wind.speed,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      visibility: data.visibility,
      fromCache: false,
    };
    cache.set(cacheKey, result);
    res.json(result);
  } catch (err) {
    handleAxiosError(err, res, city);
  }
});

router.get("/forecast", async (req, res) => {
  const { city } = req.query;
  if (!city || !city.trim()) {
    return res.status(400).json({ error: "City name is required." });
  }

  const cacheKey = `forecast_${city.trim().toLowerCase()}`;
  const cached = cache.get(cacheKey);
  if (cached) return res.json({ forecast: cached, fromCache: true });

  try {
    const data = await fetchWeather("forecast", { q: city.trim(), cnt: 40 });

    const days = {};
    data.list.forEach((entry) => {
      const date = entry.dt_txt.split(" ")[0];
      const hour = entry.dt_txt.split(" ")[1];
      if (!days[date] || hour === "12:00:00") {
        days[date] = {
          date,
          temp: Math.round(entry.main.temp),
          minTemp: Math.round(entry.main.temp_min),
          maxTemp: Math.round(entry.main.temp_max),
          description: entry.weather[0].description,
          icon: entry.weather[0].icon,
          humidity: entry.main.humidity,
          windSpeed: entry.wind.speed,
        };
      }
    });

    const forecast = Object.values(days).slice(0, 5);
    cache.set(cacheKey, forecast);
    res.json({ forecast, fromCache: false });
  } catch (err) {
    handleAxiosError(err, res, city);
  }
});

function handleAxiosError(err, res, city) {
  if (err.response) {
    const status = err.response.status;
    if (status === 404) return res.status(404).json({ error: `City "${city}" not found. Check the spelling and try again.` });
    if (status === 401) return res.status(401).json({ error: "Invalid API key. Check your backend .env configuration." });
    if (status === 429) return res.status(429).json({ error: "API rate limit exceeded. Please wait a moment and try again." });
  }
  if (err.code === "ECONNABORTED") return res.status(504).json({ error: "Request timed out." });
  console.error("Weather API error:", err.message);
  res.status(500).json({ error: "Failed to fetch weather data. Please try again." });
}

module.exports = router;
