const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const Admission = sequelize.define(
  "Admission",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dob: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    // ✅ ENUM added
    gender: {
      type: DataTypes.ENUM("Male", "Female", "Other"),
      allowNull: false,
    },

    standard: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    mobile: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    fatherName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    motherName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    emergencyContact: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    previousSchool: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    // Files
    photo: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    birthCertificate: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    reportCard: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "admissions",
    timestamps: true,
  }
);

module.exports = Admission;
