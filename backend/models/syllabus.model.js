const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const Syllabus = sequelize.define(
  "Syllabus",
  {
    class_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    subject1: { type: DataTypes.STRING, allowNull: true },
    subject2: { type: DataTypes.STRING, allowNull: true },
    subject3: { type: DataTypes.STRING, allowNull: true },
    subject4: { type: DataTypes.STRING, allowNull: true },
    subject5: { type: DataTypes.STRING, allowNull: true },
    subject6: { type: DataTypes.STRING, allowNull: true },
  },
  {
    tableName: "syllabus",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = Syllabus;
