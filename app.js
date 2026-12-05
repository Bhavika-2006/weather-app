// Page logic: fetch data and show it.

const $ = (id) => document.getElementById(id);

let unit = "C";
let latest = null;   // last successful result, so we can redraw when the unit changes
let requestId = 0;   // used to ignore slow, outdated responses

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return response.json();
}

async function search(city) {
  const myRequest = ++requestId;
  $("status").textContent = "Loading…";

  try {
    const places = await getJson(buildGeocodeUrl(city));
    if (myRequest !== requestId) return;

    if (!places.results || places.results.length === 0) {
      showError(`No city found for "${city}".`);
      return;
    }

    const place = places.results[0];
    const weather = await getJson(buildForecastUrl(place.latitude, place.longitude));
    if (myRequest !== requestId) return;

    latest = { place, weather };
    render();
    $("status").textContent = "";
    remember(city);
  } catch (error) {
    if (myRequest !== requestId) return;
    console.error(error);
    showError("Unable to fetch weather data. Please try again.");
  }
}

function showError(message) {
  latest = null;
  $("current").hidden = true;
  $("forecast-section").hidden = true;
  $("status").textContent = message;
}

function render() {
  if (!latest) return;
  const { place, weather } = latest;
  const now = weather.current;

  // textContent (not innerHTML) keeps text from the API from running as code.
  $("place").textContent = [place.name, place.country].filter(Boolean).join(", ");
  $("temp").textContent = formatTemperature(now.temperature_2m, unit);
  $("description").textContent = describeWeather(now.weather_code);
  $("feels").textContent = formatTemperature(now.apparent_temperature, unit);
  $("humidity").textContent = `${now.relative_humidity_2m}%`;
  $("wind").textContent = `${Math.round(now.wind_speed_10m)} km/h`;

  const days = weather.daily;
  $("forecast").replaceChildren(
    ...days.time.map((date, i) => {
      const item = document.createElement("li");
      const parts = [
        formatDay(date),
        describeWeather(days.weather_code[i]),
        `${formatTemperature(days.temperature_2m_max[i], unit)} / ${formatTemperature(days.temperature_2m_min[i], unit)}`,
      ];
      for (const text of parts) {
        const span = document.createElement("span");
        span.textContent = text;
        item.append(span);
      }
      return item;
    })
  );

  $("current").hidden = false;
  $("forecast-section").hidden = false;
}

// Browser storage can be blocked, so failures are ignored.
function remember(city) {
  try { localStorage.setItem("lastCity", city); } catch {}
}

function recall() {
  try { return localStorage.getItem("lastCity"); } catch { return null; }
}

$("search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const city = $("city").value.trim();
  if (city) search(city);
});

$("unit-toggle").addEventListener("click", () => {
  unit = unit === "C" ? "F" : "C";
  $("unit-toggle").textContent = unit === "C" ? "Show °F" : "Show °C";
  render();
});

const startCity = recall() || "New Delhi";
$("city").value = startCity;
search(startCity);
