import React from "react";
import type { ForecastDay } from "../types";
import { motion } from "framer-motion";

export default function ForecastCard({
  forecast,
}: {
  forecast: ForecastDay[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="max-w-3xl mx-auto mt-8 bg-white rounded-2xl shadow p-6"
    >
      <h3 className="text-xl font-semibold mb-4">5-Day Forecast</h3>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {forecast.map((day) => (
          <div
            key={day.date}
            className="text-center bg-slate-50 rounded-xl p-3"
          >
            <div className="text-sm text-slate-500">{day.date}</div>
            <img
              src={`https://openweathermap.org/img/wn/${day.icon}.png`}
              alt={day.condition}
              className="mx-auto"
            />
            <div className="text-lg font-semibold">{day.temp}°C</div>
            <div className="text-sm">{day.condition}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
