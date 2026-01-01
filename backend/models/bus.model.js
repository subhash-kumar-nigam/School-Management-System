const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const Bus = sequelize.define(
  "Bus",
  {
    bus_number: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    driver_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    driver_mobile: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    route: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    emergency_number: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "buses",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = Bus;
