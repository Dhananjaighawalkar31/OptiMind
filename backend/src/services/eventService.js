const { Op } = require("sequelize");
const Event = require("../models/Event");

async function createEvent({ user_id, event_type, value, timestamp }) {
  return Event.create({
    user_id,
    event_type,
    value,
    timestamp: timestamp || new Date(),
  });
}

async function getUserEvents(user_id, { limit = 100, from, to } = {}) {
  const where = { user_id };
  if (from || to) {
    where.timestamp = {};
    if (from) where.timestamp[Op.gte] = from;
    if (to) where.timestamp[Op.lte] = to;
  }
  return Event.findAll({ where, order: [["timestamp", "DESC"]], limit });
}

module.exports = { createEvent, getUserEvents };
