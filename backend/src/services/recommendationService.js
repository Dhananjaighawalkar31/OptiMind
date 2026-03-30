const Recommendation = require("../models/Recommendation");

function buildRecommendations({
  score,
  category,
  lateNight,
  weather = { condition: "clear" },
}) {
  const recommendations = [];
  if (score > 70) {
    recommendations.push(
      "Your Cognitive Load Index is high; opt for low-effort tasks like email triage, light reading, or team sync.",
    );
  } else if (score < 30) {
    recommendations.push(
      "You are fresh; go for deep work, focus sessions, or strategic planning tasks.",
    );
  } else {
    recommendations.push(
      "Maintain a steady pace; mix moderate focus activities with small breaks.",
    );
  }

  if (lateNight) {
    recommendations.push(
      "It is late night; postpone important decisions and pick calming, low-stress work.",
    );
  }

  if (weather.condition.toLowerCase().includes("rain")) {
    recommendations.push(
      "Rainy condition detected; choose relaxing activities like planning, reading, or non-urgent tasks.",
    );
  }

  if (weather.temp && weather.temp > 30) {
    recommendations.push(
      "Hot weather detected; avoid heavy cognitive load and hydrate often.",
    );
  }

  if (weather.temp && weather.temp < 10) {
    recommendations.push(
      "Cold weather detected; take short breaks to energize and avoid overstretching.",
    );
  }

  return recommendations;
}

async function getRecommendations(user_id, context) {
  const suggestions = buildRecommendations(context);
  const rows = await Promise.all(
    suggestions.map((message) => Recommendation.create({ user_id, message })),
  );
  return rows;
}

async function listRecommendations(user_id, limit = 20) {
  return Recommendation.findAll({
    where: { user_id },
    order: [["created_at", "DESC"]],
    limit,
  });
}

module.exports = {
  buildRecommendations,
  getRecommendations,
  listRecommendations,
};
