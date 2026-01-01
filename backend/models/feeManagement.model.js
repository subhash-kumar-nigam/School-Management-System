const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const FeeManagement = sequelize.define(
  "FeeManagement",
  {
    admission_no: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    student_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    class: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    section: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    academic_year: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    /* ===== Fee Heads ===== */
    admission_fee: { type: DataTypes.FLOAT, defaultValue: 0 },
    tuition_fee: { type: DataTypes.FLOAT, defaultValue: 0 },
    transport_fee: { type: DataTypes.FLOAT, defaultValue: 0 },
    exam_fee: { type: DataTypes.FLOAT, defaultValue: 0 },
    lab_fee: { type: DataTypes.FLOAT, defaultValue: 0 },
    sports_fee: { type: DataTypes.FLOAT, defaultValue: 0 },
    library_fee: { type: DataTypes.FLOAT, defaultValue: 0 },

    total_fee: { type: DataTypes.FLOAT },
    discount: { type: DataTypes.FLOAT, defaultValue: 0 },
    net_fee: { type: DataTypes.FLOAT },

    /* ===== Installment 1 ===== */
    installment1_amount: DataTypes.FLOAT,
    installment1_status: {
      type: DataTypes.ENUM("Paid", "Partial", "Unpaid"),
      defaultValue: "Unpaid",
    },
    installment1_payment_date: DataTypes.DATE,
    installment1_payment_mode: {
      type: DataTypes.ENUM("Cash", "UPI", "Card", "Bank Transfer", "Cheque"),
    },
    installment1_receipt_no: DataTypes.STRING,

    /* ===== Installment 2 ===== */
    installment2_amount: DataTypes.FLOAT,
    installment2_status: {
      type: DataTypes.ENUM("Paid", "Partial", "Unpaid"),
      defaultValue: "Unpaid",
    },
    installment2_payment_date: DataTypes.DATE,
    installment2_payment_mode: {
      type: DataTypes.ENUM("Cash", "UPI", "Card", "Bank Transfer", "Cheque"),
    },
    installment2_receipt_no: DataTypes.STRING,

    /* ===== Installment 3 ===== */
    installment3_amount: DataTypes.FLOAT,
    installment3_status: {
      type: DataTypes.ENUM("Paid", "Partial", "Unpaid"),
      defaultValue: "Unpaid",
    },
    installment3_payment_date: DataTypes.DATE,
    installment3_payment_mode: {
      type: DataTypes.ENUM("Cash", "UPI", "Card", "Bank Transfer", "Cheque"),
    },
    installment3_receipt_no: DataTypes.STRING,

    remarks: DataTypes.TEXT,
  },
  {
    tableName: "fee_management",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = FeeManagement;
