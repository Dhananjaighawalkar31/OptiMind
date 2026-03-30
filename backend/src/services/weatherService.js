const axios = require("axios");
require("dotenv").config();

async function getWeatherByLatLon(lat, lon) {
  if (!process.env.OPENWEATHER_API_KEY) {
    return { condition: "unknown", temp: null };
  }
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`;
    const res = await axios.get(url, { timeout: 5000 });
    const body = res.data;
    return {
      condition: body.weather?.[0]?.main || "unknown",
      description: body.weather?.[0]?.description || "",
      temp: body.main?.temp || null,
      city: body.name || "",
      raw: body,
    };
  } catch (err) {
    console.error("Weather fetch failed", err.message);
    return { condition: "unknown", temp: null };
  }
}

module.exports = { getWeatherByLatLon };
