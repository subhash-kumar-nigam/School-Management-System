const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const TimeTable = sequelize.define(
  "TimeTable",
  {
    class_name: { type: DataTypes.STRING, allowNull: false },
    section: { type: DataTypes.STRING, allowNull: false },
    total_students: { type: DataTypes.INTEGER, allowNull: false },
    class_teacher: { type: DataTypes.STRING, allowNull: false },
    room_number: { type: DataTypes.STRING, allowNull: true },
    academic_year: { type: DataTypes.STRING, allowNull: false },
    total_periods: { type: DataTypes.INTEGER, allowNull: false },
    period_duration: { type: DataTypes.INTEGER, allowNull: false },
    all_subjects: { type: DataTypes.TEXT, allowNull: true },
    lab_list: { type: DataTypes.TEXT, allowNull: true },
    timetable_image: { type: DataTypes.STRING, allowNull: true },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
  },
  {
    tableName: "timetables",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = TimeTable;
