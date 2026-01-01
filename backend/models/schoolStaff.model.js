// src/models/schoolStaff.model.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const SchoolStaff = sequelize.define(
  "SchoolStaff",
  {
    staff_code: {
      type: DataTypes.STRING,
      unique: true,
    },

    first_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    last_name: {
      type: DataTypes.STRING,
    },

    gender: {
      type: DataTypes.ENUM("Male", "Female", "Other"),
    },

    date_of_birth: {
      type: DataTypes.DATEONLY,
    },

    designation: {
      type: DataTypes.ENUM(
        "Principal",
        "Vice Principal",
        "Teacher",
        "Accountant",
        "Clerk",
        "Librarian",
        "Driver",
        "Peon",
        "Security",
        "Other"
      ),
      allowNull: false,
    },

    department: {
      type: DataTypes.ENUM(
        "Administration",
        "Teaching",
        "Accounts",
        "Transport",
        "Library",
        "Maintenance",
        "Other"
      ),
      allowNull: false,
    },

    qualification: DataTypes.STRING,
    experience_years: DataTypes.INTEGER,

    mobile: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    alternate_mobile: DataTypes.STRING,
    email: DataTypes.STRING,

    address: DataTypes.TEXT,
    city: DataTypes.STRING,
    state: DataTypes.STRING,
    pincode: DataTypes.STRING,

    joining_date: DataTypes.DATEONLY,

    salary: DataTypes.DECIMAL(10, 2),
    pf_amount: DataTypes.DECIMAL(10, 2),

    employment_type: {
      type: DataTypes.ENUM("Permanent", "Contract", "Part Time"),
    },

    status: {
      type: DataTypes.ENUM("Active", "Inactive"),
      defaultValue: "Active",
    },

    documents_submitted: DataTypes.TEXT,

    staff_photo: DataTypes.STRING,
    remarks: DataTypes.TEXT,
  },
  {
    tableName: "school_staff",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = SchoolStaff;
