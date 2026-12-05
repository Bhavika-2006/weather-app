const test = require("node:test");
const assert = require("node:assert");
const w = require("./weather.js");

test("describes known and unknown weather codes", () => {
  assert.strictEqual(w.describeWeather(0), "Clear sky");
  assert.strictEqual(w.describeWeather(1234), "Unknown");
});

test("converts temperatures", () => {
  assert.strictEqual(w.formatTemperature(0, "F"), "32°F");
  assert.strictEqual(w.formatTemperature(100, "F"), "212°F");
  assert.strictEqual(w.formatTemperature(21.6, "C"), "22°C");
});

test("formats the weekday", () => {
  assert.strictEqual(w.formatDay("2026-12-04"), "Fri");
});

test("encodes city names safely in the URL", () => {
  const url = new URL(w.buildGeocodeUrl("New Delhi & more"));
  assert.strictEqual(url.searchParams.get("name"), "New Delhi & more");
});

test("asks for a 5-day forecast", () => {
  const url = new URL(w.buildForecastUrl(28.6, 77.2));
  assert.strictEqual(url.searchParams.get("forecast_days"), "5");
  assert.strictEqual(url.searchParams.get("latitude"), "28.6");
});
