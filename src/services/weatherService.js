const CURRENT_WEATHER_URL =
  "https://api.jsonbin.io/v3/b/6981949143b1c97be9616e06"

const FORECAST_URL =
  "https://api.jsonbin.io/v3/b/698194e3d0ea881f409cdb34"

export const getCurrentWeather = async () => {
  const res = await fetch(CURRENT_WEATHER_URL, { cache: "no-store" })
  if (!res.ok) throw new Error("Weather fetch failed")

  const json = await res.json()
  const d = json.record.data

  return {
    city: d.city,
    country: d.country,
    temperature: d.temperatureC,
    condition: d.condition,
    humidity: d.humidityPercent,
    wind_speed: d.windKmph,
    last_updated: new Date(d.updatedAtIso).toLocaleString()
  }
}

export const getForecast = async () => {
  const res = await fetch(FORECAST_URL, { cache: "no-store" })
  if (!res.ok) throw new Error("Forecast fetch failed")

  const json = await res.json()

  return json.record.data.days.map(day => ({
    date: day.dateIso,
    min: day.minTempC,
    max: day.maxTempC,
    condition: day.condition
  }))
}
