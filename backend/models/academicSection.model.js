const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const AcademicSection = sequelize.define(
  "AcademicSection",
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
    tableName: "academic_sections",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = AcademicSection;
