const eventService = require("../services/eventService");

async function logEvent(req, res, next) {
  try {
    const data = { user_id: req.user.id, ...req.body };
    const saved = await eventService.createEvent(data);
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
}

async function listEvents(req, res, next) {
  try {
    const events = await eventService.getUserEvents(req.user.id, req.query);
    res.json(events);
  } catch (err) {
    next(err);
  }
}

module.exports = { logEvent, listEvents };
