import React from "react";
import type { Weather, GeoLocation } from "../types";
import { motion } from "framer-motion";

type Props = {
  weather: Weather;
  location: GeoLocation;
  onAddFavorite: (g: GeoLocation) => void;
};

export default function WeatherCard({
  weather,
  location,
  onAddFavorite,
}: Props) {
  const iconUrl = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-3xl mx-auto mt-6 bg-gradient-to-r from-white to-slate-50 rounded-2xl shadow p-6 flex gap-6 items-center"
    >
      <img src={iconUrl} alt={weather.condition} className="w-28 h-28" />
      <div className="flex-1">
        <div className="flex items-baseline gap-3">
          <h2 className="text-4xl font-bold">{weather.temp}°C</h2>
          <span className="text-sm text-slate-500">
            Feels like {weather.feels_like}°C
          </span>
        </div>
        <div className="mt-1 text-xl font-medium">{weather.condition}</div>
        <div className="mt-3 text-sm text-slate-600">{weather.name}</div>
        <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
          <div className="bg-white/60 p-3 rounded-xl">
            Humidity
            <br />
            <span className="font-semibold">{weather.humidity}%</span>
          </div>
          <div className="bg-white/60 p-3 rounded-xl">
            Wind
            <br />
            <span className="font-semibold">{weather.wind_speed} m/s</span>
          </div>
          <div className="bg-white/60 p-3 rounded-xl">
            Condition
            <br />
            <span className="font-semibold">{weather.condition}</span>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => onAddFavorite(location)}
            className="px-3 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
          >
            + Add to Favorites
          </button>
        </div>
      </div>
    </motion.div>
  );
}
