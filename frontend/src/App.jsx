import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/weatherCard";

export default function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const fetchWeather = async (city) => {
    if (!city) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`http://localhost:5000/api/weather?city=${city}`);
      const data = await response.json();
      if (response.ok) setWeatherData(data);
      else setError("City not found 🌧️");
    } catch {
      setError("Unable to fetch data 😢");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"} min-h-screen transition-all duration-500`}>
      <header className="p-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold">Weather App 🌤️</h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-3 py-2 text-sm rounded-md bg-blue-500 text-white hover:bg-blue-600 transition"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </header>

      <main className="flex flex-col items-center px-4">
        <SearchBar onSearch={fetchWeather} />

        {loading && <p className="mt-6 text-lg animate-pulse">Fetching weather...</p>}
        {error && <p className="mt-6 text-red-500">{error}</p>}

        {weatherData && (
          <div className="mt-8 w-full max-w-md">
            <WeatherCard data={weatherData} />
          </div>
        )}
      </main>

      <footer className="text-center mt-10 p-4 text-sm opacity-70">
        Built with ❤️ Abhay Singh
      </footer>
    </div>
  );
}
