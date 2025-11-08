import { useState } from "react";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/weatherCard";
import { getWeatherData } from "../utils/weatherApi";

const Home = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (city) => {
    setWeatherData(null);
    setError("");
    setLoading(true);
    try {
      const data = await getWeatherData(city);
      setWeatherData(data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError("City not found. Please try again.");
      } else {
        setError("Something went wrong. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center mt-10">
      <SearchBar onSearch={handleSearch} />

      {loading && (
        <p className="mt-8 text-blue-800 font-semibold animate-pulse">
          Loading weather data...
        </p>
      )}

      {error && (
        <p className="mt-8 text-red-600 font-semibold">{error}</p>
      )}

      {!loading && !error && weatherData && (
        <WeatherCard data={weatherData} />
      )}

      {!loading && !error && !weatherData && (
        <div className="mt-10 bg-white/20 rounded-xl p-10 shadow-md text-center w-80 text-blue-900">
          <p className="text-lg font-semibold">
            Search a city to see weather info ☁️
          </p>
        </div>
      )}
    </div>
  );
};

export default Home;
