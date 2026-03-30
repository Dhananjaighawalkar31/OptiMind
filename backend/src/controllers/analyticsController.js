const analyticsService = require("../services/analyticsService");

async function getAnalytics(req, res, next) {
  try {
    const summary = await analyticsService.getActivitySummary(req.user.id, 14);
    res.json(summary);
  } catch (err) {
    next(err);
  }
}

module.exports = { getAnalytics };
