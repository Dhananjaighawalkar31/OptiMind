const sequelize = require("../config/db");
const User = require("../models/User");
const Event = require("../models/Event");
const FatigueScore = require("../models/FatigueScore");
const Recommendation = require("../models/Recommendation");

async function migrate() {
  try {
    await sequelize.authenticate();
    console.log("DB connection OK");
    await sequelize.sync({ alter: true });
    console.log("DB synced");
    process.exit(0);
  } catch (err) {
    console.error("Migration failed", err);
    process.exit(1);
  }
}

migrate();
