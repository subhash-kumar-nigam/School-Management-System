const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const TotalStudent = sequelize.define(
  "TotalStudent",
  {
    name: { type: DataTypes.STRING, allowNull: false },
    roll_number: { type: DataTypes.STRING, allowNull: false },
    class_name: { type: DataTypes.STRING, allowNull: false },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
  },
  {
    tableName: "total_students",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = TotalStudent;
