const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const StaffSalaryMonthly = sequelize.define(
  "StaffSalaryMonthly",
  {
    staff_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    staff_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    designation: {
      type: DataTypes.ENUM(
        "Teacher",
        "Principal",
        "Vice Principal",
        "Clerk",
        "Accountant",
        "Librarian",
        "Driver",
        "Peon",
        "Other"
      ),
      allowNull: false,
    },

    department: {
      type: DataTypes.ENUM(
        "Academic",
        "Administration",
        "Transport",
        "Accounts",
        "Library",
        "Support"
      ),
      allowNull: false,
    },

    month: {
      type: DataTypes.ENUM(
        "January","February","March","April","May","June",
        "July","August","September","October","November","December"
      ),
      allowNull: false,
    },

    year: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    total_working_days: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    total_attendance: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    cl_days: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    basic_salary: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },

    pf: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },

    paid_salary: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },

    payment_status: {
      type: DataTypes.ENUM("Pending", "Paid", "Partial"),
      defaultValue: "Pending",
    },

    payment_mode: {
      type: DataTypes.ENUM(
        "Cash",
        "Bank Transfer",
        "Account",
        "Cheque",
        "UPI"
      ),
      defaultValue: "Account",
    },

    payment_date: {
      type: DataTypes.DATEONLY,
    },

    remarks: {
      type: DataTypes.TEXT,
    },
  },
  {
    tableName: "staff_salary_monthly",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
    indexes: [
      {
        unique: true,
        fields: ["staff_id", "month", "year"],
      },
    ],
  }
);

module.exports = StaffSalaryMonthly;
