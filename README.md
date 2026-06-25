# Skycast – Weather Forecast App

A full-stack weather application built with React.js (frontend) and Node.js/Express (backend), using the OpenWeatherMap API.

---

## Prerequisites

- **Node.js** v16 or higher → https://nodejs.org
- **OpenWeatherMap API Key** (free) → https://openweathermap.org/api

---

## Setup (Windows)

### Step 1 – Get your API Key
1. Sign up at https://openweathermap.org/api
2. Go to **My API Keys** and copy your key
3. Free tier allows 60 calls/minute

### Step 2 – Configure the backend
Open `backend\.env` and replace the placeholder:
```
OPENWEATHER_API_KEY=paste_your_key_here
```

### Step 3 – Install & run the backend
Open a terminal in the `backend` folder:
```
cd backend
npm install
npm start
```
You should see: `✅ Backend running on http://localhost:5000`

### Step 4 – Install & run the frontend
Open a **second** terminal in the `frontend` folder:
```
cd frontend
npm install
npm start
```
The app opens automatically at http://localhost:3000

---

## Features
- 🌤 Current weather (temperature, humidity, wind, pressure, visibility)
- 📅 5-day forecast
- ⚡ Response caching (10 min TTL) to reduce API calls
- 🔒 API key hidden on backend — never exposed to browser
- 🛡 Graceful error handling for invalid city, rate limits, timeouts
- 📱 Responsive design

## File Structure
```
weather-app/
├── backend/
│   ├── .env                  ← Add your API key here
│   ├── package.json
│   ├── server.js
│   └── routes/weather.js
└── frontend/
    ├── .env
    ├── package.json
    ├── public/index.html
    └── src/
        ├── App.js
        ├── App.css
        └── components/
            ├── SearchBar.jsx
            ├── WeatherCard.jsx
            ├── ForecastCard.jsx
            └── ErrorMessage.jsx
```
