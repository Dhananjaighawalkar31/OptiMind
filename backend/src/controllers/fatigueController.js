const fatigueService = require("../services/fatigueService");
const weatherService = require("../services/weatherService");

async function getFatigue(req, res, next) {
  try {
    const { lat, lon } = req.query;
    let weather = { condition: "unknown", temp: null };
    if (lat && lon) {
      weather = await weatherService.getWeatherByLatLon(
        parseFloat(lat),
        parseFloat(lon),
      );
    }
    const result = await fatigueService.calculateCLI(req.user.id, { weather });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

async function getFatigueHistory(req, res, next) {
  try {
    const list = await fatigueService.getRecentFatigue(req.user.id);
    res.json(list);
  } catch (err) {
    next(err);
  }
}

module.exports = { getFatigue, getFatigueHistory };
