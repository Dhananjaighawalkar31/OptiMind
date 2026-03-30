const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");

const Recommendation = sequelize.define(
  "Recommendation",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    message: { type: DataTypes.TEXT, allowNull: false },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "recommendations",
    timestamps: false,
    indexes: [{ fields: ["user_id"] }, { fields: ["created_at"] }],
  },
);

Recommendation.belongsTo(User, { foreignKey: "user_id", onDelete: "CASCADE" });
User.hasMany(Recommendation, { foreignKey: "user_id" });

module.exports = Recommendation;
