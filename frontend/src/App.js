import React, { useState, useCallback } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import ErrorMessage from "./components/ErrorMessage";
import "./App.css";

const API = process.env.REACT_APP_BACKEND_URL || "http://localhost:5000";

export default function App() {
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastCity, setLastCity] = useState("");

  const fetchWeather = useCallback(async (city) => {
    if (!city.trim()) return;
    setLoading(true);
    setError(null);
    setCurrent(null);
    setForecast([]);
    setLastCity(city);

    try {
      const [currentRes, forecastRes] = await Promise.all([
        axios.get(`${API}/api/weather/current`, { params: { city } }),
        axios.get(`${API}/api/weather/forecast`, { params: { city } }),
      ]);
      setCurrent(currentRes.data);
      setForecast(forecastRes.data.forecast || []);
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        (err.code === "ERR_NETWORK"
          ? "Cannot connect to backend. Make sure the server is running on port 5000."
          : "Something went wrong. Please try again.");
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">⛅</span>
            <span className="logo-text">Skycast</span>
          </div>
          <p className="tagline">Real-time weather, anywhere on Earth</p>
        </div>
      </header>

      <main className="app-main">
        <SearchBar onSearch={fetchWeather} loading={loading} />

        {loading && (
          <div className="loading-state">
            <div className="spinner" />
            <p>Fetching weather for <strong>{lastCity}</strong>…</p>
          </div>
        )}

        {error && !loading && <ErrorMessage message={error} />}

        {current && !loading && (
          <>
            <WeatherCard data={current} />
            {forecast.length > 0 && (
              <section className="forecast-section">
                <h2 className="section-title">5-Day Forecast</h2>
                <div className="forecast-grid">
                  {forecast.map((day) => (
                    <ForecastCard key={day.date} data={day} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {!current && !loading && !error && (
          <div className="empty-state">
            <div className="empty-icon">🌍</div>
            <p>Search for any city to get started</p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Powered by <a href="https://openweathermap.org" target="_blank" rel="noreferrer">OpenWeatherMap</a></p>
      </footer>
    </div>
  );
}
