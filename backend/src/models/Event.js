const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");

const Event = sequelize.define(
  "Event",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    event_type: {
      type: DataTypes.ENUM("decision", "distraction", "break"),
      allowNull: false,
    },
    value: { type: DataTypes.STRING, allowNull: false },
    timestamp: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "events",
    timestamps: false,
    indexes: [{ fields: ["user_id"] }, { fields: ["timestamp"] }],
  },
);

Event.belongsTo(User, { foreignKey: "user_id", onDelete: "CASCADE" });
User.hasMany(Event, { foreignKey: "user_id" });

module.exports = Event;
