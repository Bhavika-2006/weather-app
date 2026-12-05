// Pure helper functions. They do not touch the page, so they are easy to test.

const WEATHER_CODES = {
  0: "Clear sky",
  1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
  45: "Fog", 48: "Freezing fog",
  51: "Light drizzle", 53: "Drizzle", 55: "Heavy drizzle",
  56: "Freezing drizzle", 57: "Freezing drizzle",
  61: "Light rain", 63: "Rain", 65: "Heavy rain",
  66: "Freezing rain", 67: "Freezing rain",
  71: "Light snow", 73: "Snow", 75: "Heavy snow", 77: "Snow grains",
  80: "Light showers", 81: "Showers", 82: "Heavy showers",
  85: "Snow showers", 86: "Heavy snow showers",
  95: "Thunderstorm", 96: "Thunderstorm with hail", 99: "Thunderstorm with hail",
};

function describeWeather(code) {
  return WEATHER_CODES[code] || "Unknown";
}

function formatTemperature(celsius, unit) {
  const value = unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(value)}°${unit}`;
}

function formatDay(isoDate) {
  // Parse and print in UTC so the day never shifts with the viewer's time zone.
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "short",
    timeZone: "UTC",
  });
}

function buildGeocodeUrl(city) {
  const params = new URLSearchParams({ name: city, count: "1", language: "en", format: "json" });
  return `https://geocoding-api.open-meteo.com/v1/search?${params}`;
}

function buildForecastUrl(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
    forecast_days: "5",
  });
  return `https://api.open-meteo.com/v1/forecast?${params}`;
}

// Lets Node.js load these functions for testing.
if (typeof module !== "undefined") {
  module.exports = { describeWeather, formatTemperature, formatDay, buildGeocodeUrl, buildForecastUrl };
}
