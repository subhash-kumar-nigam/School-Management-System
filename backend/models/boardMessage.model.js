const { DataTypes } = require("sequelize");
const sequelize = require("../config/connection");

const BoardMessage = sequelize.define(
  "BoardMessage",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "board_messages",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = BoardMessage;
