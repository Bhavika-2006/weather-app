# 🌦️ Weather in Your City

Search any city to see the current weather and a 5-day forecast.

**Live demo:** https://bhavika-2006.github.io/weather-app/

## Features
- City search with current temperature, "feels like", humidity and wind
- 5-day forecast
- Switch between °C and °F without reloading
- Remembers your last search
- Clear messages for unknown cities and network errors

## Built with
HTML, CSS and JavaScript, with data from the free [Open-Meteo](https://open-meteo.com/) API. No API key is needed, so no secrets are stored in the code.

## How it works
1. The city name is sent to Open-Meteo's geocoding API to get its latitude and longitude.
2. Those coordinates are sent to the forecast API.
3. The page displays the result.

Design choices:
- `weather.js` holds pure functions so they can be tested separately from the page.
- A request counter stops a slow, older search from overwriting a newer one.
- API text is inserted with `textContent`, which prevents it from running as code.

## Run it
Download the files and open `index.html` in a browser.

To run the tests (requires Node.js):

```bash
node --test
```

## Credits
Built with help from an AI assistant (Claude).
