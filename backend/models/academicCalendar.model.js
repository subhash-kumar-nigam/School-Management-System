const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection"); // ✅ Database connection

const AcademicCalendar = sequelize.define(
  "AcademicCalendar",
  {
    month: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    title1: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    title2: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    title3: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "academic_calendars",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = AcademicCalendar;
