import React from "react";
import {
  WiHumidity,
  WiStrongWind,
  WiDaySunny,
  WiCloud,
  WiRain,
  WiSnow,
} from "react-icons/wi";

export default function WeatherCard({ data }) {
  // ✅ Safely check data
  if (!data || !data.main || !data.weather || !data.weather[0]) {
    return <p className="text-center text-gray-500 mt-6">No weather data available.</p>;
  }

  // ✅ Directly use Celsius (no need to convert)
  const tempC = data.main.temp.toFixed(1);
  const condition = data.weather[0].main;
  const humidity = data.main.humidity;
  const wind = data.wind?.speed || 0;

  // ✅ Weather icons
  const weatherIcons = {
    Clear: <WiDaySunny className="text-yellow-400" size={64} />,
    Clouds: <WiCloud className="text-gray-300" size={64} />,
    Rain: <WiRain className="text-blue-400" size={64} />,
    Snow: <WiSnow className="text-blue-200" size={64} />,
    Default: <WiDaySunny className="text-orange-300" size={64} />,
  };

  // ✅ Gradient backgrounds
  const bgColors = {
    Clear: "from-yellow-300 to-orange-400",
    Clouds: "from-gray-300 to-gray-500",
    Rain: "from-blue-400 to-blue-600",
    Snow: "from-blue-200 to-white",
    Default: "from-sky-300 to-blue-500",
  };

  const bg = bgColors[condition] || bgColors.Default;
  const icon = weatherIcons[condition] || weatherIcons.Default;

  return (
    <div
      className={`rounded-2xl shadow-xl p-6 text-center bg-gradient-to-b ${bg} transition-all duration-500`}
    >
      {/* City Name */}
      <h2 className="text-3xl font-semibold text-white mb-2">{data.name}</h2>

      {/* Icon */}
      <div className="flex justify-center mb-2">{icon}</div>

      {/* Temperature */}
      <p className="text-6xl font-bold text-white mb-1">{tempC}°C</p>

      {/* Condition */}
      <p className="text-lg text-white mb-4">{data.weather[0].description}</p>

      {/* Extra Info */}
      <div className="flex justify-around text-white mt-4">
        <div className="flex items-center gap-2">
          <WiHumidity size={28} /> <span>{humidity}%</span>
        </div>
        <div className="flex items-center gap-2">
          <WiStrongWind size={28} /> <span>{wind} m/s</span>
        </div>
      </div>
    </div>
  );
}
