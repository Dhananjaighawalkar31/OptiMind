const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");

const FatigueScore = sequelize.define(
  "FatigueScore",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    score: { type: DataTypes.INTEGER, allowNull: false },
    calculated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "fatigue_scores",
    timestamps: false,
    indexes: [{ fields: ["user_id"] }, { fields: ["calculated_at"] }],
  },
);

FatigueScore.belongsTo(User, { foreignKey: "user_id", onDelete: "CASCADE" });
User.hasMany(FatigueScore, { foreignKey: "user_id" });

module.exports = FatigueScore;
