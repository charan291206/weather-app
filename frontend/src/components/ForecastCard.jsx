import React from "react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function ForecastCard({ data }) {
  const date = new Date(data.date + "T12:00:00");
  const dayName = DAYS[date.getDay()];
  const iconUrl = `https://openweathermap.org/img/wn/${data.icon}@2x.png`;

  return (
    <div className="forecast-card">
      <div className="forecast-day">{dayName}</div>
      <img className="forecast-icon" src={iconUrl} alt={data.description} />
      <div className="forecast-temp">{data.temp}°C</div>
      <div className="forecast-range">{data.minTemp}° / {data.maxTemp}°</div>
      <div className="forecast-desc">{data.description}</div>
    </div>
  );
}
