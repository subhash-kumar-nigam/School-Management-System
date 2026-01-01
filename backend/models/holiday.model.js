const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const Holiday = sequelize.define(
  "Holiday",
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    duration: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    student: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    teacher: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "holidays",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = Holiday;
