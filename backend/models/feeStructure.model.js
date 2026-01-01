const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const FeeStructure = sequelize.define(
  "FeeStructure",
  {
    class_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    admission_fee: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    installment_1: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    installment_2: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    installment_3: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    tuition_fee: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    total_fee: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
  },
  {
    tableName: "fee_structures",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = FeeStructure;
