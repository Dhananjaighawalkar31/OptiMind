const recommendationService = require("../services/recommendationService");

async function getRecommendations(req, res, next) {
  try {
    const { score, lateNight, weather } = req.query;
    const context = {
      score: Number(score) || 50,
      category: "Moderate",
      lateNight: lateNight === "true",
      weather: weather
        ? JSON.parse(weather)
        : { condition: "clear", temp: null },
    };
    const rows = await recommendationService.getRecommendations(
      req.user.id,
      context,
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

async function listRecommendations(req, res, next) {
  try {
    const rows = await recommendationService.listRecommendations(req.user.id);
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

module.exports = { getRecommendations, listRecommendations };
