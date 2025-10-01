import React, { useEffect, useRef, useState } from "react";
import SearchBar from "./components/SearchBar";
import AutoComplete from "./components/AutoComplete";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import FavoritesList from "./components/FavoritesList";
import useDebounce from "./hooks/useDebounce";
import {
  fetchGeoSuggestions,
  fetchWeatherByCoords,
  fetchForecast,
} from "./services/weather";
import type { GeoLocation, Weather, ForecastDay } from "./types";

const FAVORITES_KEY = "weather_app_favorites_v1";

export default function App() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 450);

  const [suggestions, setSuggestions] = useState<GeoLocation[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  const [weather, setWeather] = useState<Weather | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [favorites, setFavorites] = useState<GeoLocation[]>([]);
  const [currentLocation, setCurrentLocation] = useState<GeoLocation | null>(
    null
  );

  const geoAbortRef = useRef<AbortController | null>(null);
  const weatherAbortRef = useRef<AbortController | null>(null);

  // load favorites from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      if (raw) setFavorites(JSON.parse(raw));
    } catch (e) {
      console.warn("Failed to load favorites", e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch (e) {}
  }, [favorites]);

  // fetch suggestions when debouncedQuery changes
  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    geoAbortRef.current?.abort();
    const ctrl = new AbortController();
    geoAbortRef.current = ctrl;
    setLoadingSuggestions(true);
    fetchGeoSuggestions(debouncedQuery, 6, ctrl.signal)
      .then((res) => {
        setSuggestions(res);
        setShowSuggestions(true);
      })
      .catch((err: any) => {
        if (err.name !== "AbortError") console.error(err);
      })
      .finally(() => setLoadingSuggestions(false));

    return () => ctrl.abort();
  }, [debouncedQuery]);

  const fetchWeather = (lat: number, lon: number, location?: GeoLocation) => {
    weatherAbortRef.current?.abort();
    const ctrl = new AbortController();
    weatherAbortRef.current = ctrl;

    setError(null);

    Promise.all([
      fetchWeatherByCoords(lat, lon, ctrl.signal),
      fetchForecast(lat, lon, ctrl.signal),
    ])
      .then(([w, f]) => {
        setWeather(w);
        setForecast(f);
        if (location) setCurrentLocation(location);
        else setCurrentLocation({ name: w.name, lat: w.lat, lon: w.lon });
      })
      .catch((err: any) => {
        if (err.name === "AbortError") return;
        console.error(err);
        setError(err.message || "Failed to load weather");
      });
  };

  const handleSelect = (g: GeoLocation) => {
    setQuery(
      `${g.name}${g.state ? ", " + g.state : ""}${
        g.country ? ", " + g.country : ""
      }`
    );
    setShowSuggestions(false);
    fetchWeather(g.lat, g.lon, g);
  };

  const handleSubmit = () => {
    if (!query.trim()) return;
    fetchGeoSuggestions(query, 1)
      .then((res) => {
        if (res.length) handleSelect(res[0]);
        else setError("No location found");
      })
      .catch((err) => setError(err.message));
  };

  const handleAddFavorite = (g: GeoLocation | null) => {
    if (!g && !currentLocation) return;
    const loc = g ?? currentLocation!;
    const exists = favorites.some(
      (f) => f.name === loc.name && f.lat === loc.lat && f.lon === loc.lon
    );
    if (!exists) setFavorites([...favorites, loc]);
  };

  const handleRemoveFavorite = (g: GeoLocation) => {
    setFavorites(
      favorites.filter(
        (f) => !(f.name === g.name && f.lat === g.lat && f.lon === g.lon)
      )
    );
  };
  return (
    <div className="min-h-screen py-12 px-4 bg-slate-200 md:bg-gradient-to-b md:from-slate-200 md:to-slate-400">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-extrabold">Weather Now</h1>
        <p className="text-slate-500 mt-2">
          Search your city to get current weather and forecast!
        </p>
      </header>

      <SearchBar
        value={query}
        onChange={(v) => {
          setQuery(v);
          setError(null);
        }}
        onSubmit={handleSubmit}
      />

      {loadingSuggestions && (
        <div className="text-center mt-3 text-sm text-slate-500">
          Searching...
        </div>
      )}

      <AutoComplete
        suggestions={suggestions}
        onSelect={handleSelect}
        visible={showSuggestions}
        loading={loadingSuggestions}
      />

      <main className="mt-6">
        {error && <div className="text-center text-red-500 mt-3">{error}</div>}
        {weather && (
          <WeatherCard
            weather={weather}
            location={
              currentLocation ?? {
                name: weather.name,
                lat: weather.lat,
                lon: weather.lon,
              }
            }
            onAddFavorite={() =>
              handleAddFavorite(
                currentLocation ?? {
                  name: weather.name,
                  lat: weather.lat,
                  lon: weather.lon,
                }
              )
            }
          />
        )}
        {forecast.length > 0 && <ForecastCard forecast={forecast} />}
        <FavoritesList
          favorites={favorites}
          onSelect={(g) => fetchWeather(g.lat, g.lon, g)}
          onRemove={handleRemoveFavorite}
        />
      </main>

      <footer className="max-w-3xl mx-auto mt-12 text-sm text-slate-400 text-center">
        Data powered by OpenWeather
      </footer>
    </div>
  );
}
