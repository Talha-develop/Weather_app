import type{ GeoLocation, Weather, ForecastDay } from '../types'


const KEY = import.meta.env.VITE_OPENWEATHER_API_KEY as string
if (!KEY) console.warn('VITE_OPENWEATHER_API_KEY is not set')


export async function fetchGeoSuggestions(query: string, limit = 5, signal?: AbortSignal): Promise<GeoLocation[]> {
const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=${limit}&appid=${KEY}`
const res = await fetch(url, { signal })
if (!res.ok) throw new Error('Geocoding request failed')
const data = await res.json()
return data.map((item: any) => ({
name: item.name,
lat: item.lat,
lon: item.lon,
country: item.country,
state: item.state,
}))
}


export async function fetchWeatherByCoords(lat: number, lon: number, signal?: AbortSignal): Promise<Weather> {
const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${KEY}`
const res = await fetch(url, { signal })
if (!res.ok) throw new Error('Weather request failed')
const data = await res.json()
return {
name: data.name,
lat: data.coord?.lat ?? lat,
lon: data.coord?.lon ?? lon,
temp: Math.round(data.main.temp),
feels_like: Math.round(data.main.feels_like),
humidity: data.main.humidity,
wind_speed: data.wind?.speed ?? 0,
condition: data.weather?.[0]?.main ?? 'Unknown',
icon: data.weather?.[0]?.icon ?? '01d',
}
}


export async function fetchForecast(lat: number, lon: number, signal?: AbortSignal): Promise<ForecastDay[]> {
const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&cnt=40&appid=${KEY}`
const res = await fetch(url, { signal })
if (!res.ok) throw new Error('Forecast request failed')
const data = await res.json()


// Group forecast items by date (simple grouping)
const map = new Map<string, any[]>()
data.list.forEach((item: any) => {
const date = new Date(item.dt * 1000).toLocaleDateString()
if (!map.has(date)) map.set(date, [])
map.get(date)?.push(item)
})


const days: ForecastDay[] = []
Array.from(map.entries()).slice(0, 5).forEach(([date, items]) => {
// choose midday item if possible (approx)
const pick = items[Math.floor(items.length / 2)]
days.push({
date,
temp: Math.round(pick.main.temp),
condition: pick.weather?.[0]?.main ?? 'Unknown',
icon: pick.weather?.[0]?.icon ?? '01d',
})
})


return days
}