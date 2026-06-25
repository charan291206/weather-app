import React from "react";

export default function WeatherCard({ data }) {
  const iconUrl = `https://openweathermap.org/img/wn/${data.icon}@2x.png`;

  return (
    <div className="weather-card">
      <div className="weather-card-top">
        <div>
          <div className="location-name">{data.city}</div>
          <div className="location-country">{data.country}</div>
        </div>
        {data.fromCache && <span className="cache-badge">Cached</span>}
      </div>

      <div className="weather-main">
        <img className="weather-icon" src={iconUrl} alt={data.description} />
        <div>
          <div className="temperature">
            {data.temperature}<span className="temp-unit">°C</span>
          </div>
          <div className="weather-desc">{data.description}</div>
          <div className="feels-like">Feels like {data.feelsLike}°C</div>
        </div>
      </div>

      <div className="weather-stats">
        <div className="stat">
          <div className="stat-value">{data.humidity}%</div>
          <div className="stat-label">Humidity</div>
        </div>
        <div className="stat">
          <div className="stat-value">{data.windSpeed} m/s</div>
          <div className="stat-label">Wind</div>
        </div>
        <div className="stat">
          <div className="stat-value">{data.pressure} hPa</div>
          <div className="stat-label">Pressure</div>
        </div>
        <div className="stat">
          <div className="stat-value">{(data.visibility / 1000).toFixed(1)} km</div>
          <div className="stat-label">Visibility</div>
        </div>
      </div>
    </div>
  );
}
