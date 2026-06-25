import React, { useState } from "react";

export default function SearchBar({ onSearch, loading }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) onSearch(city.trim());
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        className="search-input"
        type="text"
        placeholder="Enter city name (e.g. London, Tokyo, Mumbai)…"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        disabled={loading}
        autoFocus
      />
      <button className="search-btn" type="submit" disabled={loading || !city.trim()}>
        {loading ? "…" : "Search"}
      </button>
    </form>
  );
}
