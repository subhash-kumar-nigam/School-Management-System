const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const TopStudent = sequelize.define(
  "TopStudent",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    studentClass: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    section: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    percentage: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: false,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "topstudents",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = TopStudent;
