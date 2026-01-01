const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const SchoolNotification = sequelize.define(
  "SchoolNotification",
  {
    heading: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    title: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
  },
  {
    tableName: "school_notifications",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = SchoolNotification;
