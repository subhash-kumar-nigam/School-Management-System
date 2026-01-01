const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const Uniform = sequelize.define(
  "Uniform",
  {
    class_name: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    days: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    person: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    title: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "uniforms",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = Uniform;
