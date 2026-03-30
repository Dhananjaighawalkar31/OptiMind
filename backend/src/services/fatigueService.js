const Event = require("../models/Event");
const FatigueScore = require("../models/FatigueScore");

const weights = {
  decision: 2.5,
  lateNight: 15,
  switching: 8,
  break: 20,
};

function categorize(score) {
  if (score < 30) return "Fresh";
  if (score <= 70) return "Moderate";
  return "Fatigued";
}

async function calculateCLI(user_id, options = {}) {
  const events = await Event.findAll({ where: { user_id } });

  const decision_count = events.filter(
    (e) => e.event_type === "decision",
  ).length;
  const breaks = events.filter((e) => e.event_type === "break").length;
  const switch_count = Math.max(
    0,
    events.length - 1 - events.filter((e) => e.event_type === "break").length,
  );
  const lateNight = events.filter(
    (e) => new Date(e.timestamp).getHours() >= 21,
  ).length;

  const weather = options.weather || { condition: "clear" };

  let base = decision_count * weights.decision;
  base += lateNight * weights.lateNight;
  base += switch_count * weights.switching;
  base -= breaks * weights.break;

  if (weather.condition && weather.condition.toLowerCase().includes("rain")) {
    base += 10;
  }
  if (weather.temp && weather.temp > 30) {
    base += 10;
  }

  const score = Math.max(0, Math.round(base * 100) / 100);
  const category = categorize(score);

  const record = await FatigueScore.create({
    user_id,
    score,
    calculated_at: new Date(),
  });

  return {
    score,
    category,
    details: { decision_count, breaks, switch_count, lateNight, weather },
    record,
  };
}

async function getRecentFatigue(user_id, limit = 20) {
  return FatigueScore.findAll({
    where: { user_id },
    order: [["calculated_at", "DESC"]],
    limit,
  });
}

module.exports = { calculateCLI, getRecentFatigue };
