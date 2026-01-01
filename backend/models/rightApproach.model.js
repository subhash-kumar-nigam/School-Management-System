const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection"); // ✅ DB connection

const RightApproach = sequelize.define(
  "RightApproach",
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    tableName: "right_approaches",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = RightApproach;
