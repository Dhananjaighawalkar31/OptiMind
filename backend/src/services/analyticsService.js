const { Op } = require("sequelize");
const Event = require("../models/Event");
const FatigueScore = require("../models/FatigueScore");

async function getActivitySummary(user_id, rangeDays = 7) {
  const since = new Date();
  since.setDate(since.getDate() - rangeDays);
  const events = await Event.findAll({
    where: {
      user_id,
      timestamp: { [Op.gte]: since },
    },
  });

  const byType = events.reduce((acc, e) => {
    acc[e.event_type] = (acc[e.event_type] || 0) + 1;
    return acc;
  }, {});

  const fatigue = await FatigueScore.findAll({
    where: { user_id, calculated_at: { [Op.gte]: since } },
    order: [["calculated_at", "ASC"]],
  });

  return {
    eventCount: events.length,
    byType,
    fatigueTrend: fatigue.map((f) => ({
      date: f.calculated_at,
      score: f.score,
      category: f.category,
    })),
  };
}

module.exports = { getActivitySummary };
