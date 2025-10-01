export type GeoLocation = {
name: string
lat: number
lon: number
country?: string
state?: string
}


export type Weather = {
name: string
lat: number
lon: number
temp: number
feels_like: number
humidity: number
wind_speed: number
condition: string
icon: string
}


export type ForecastDay = {
date: string
temp: number
condition: string
icon: string
}