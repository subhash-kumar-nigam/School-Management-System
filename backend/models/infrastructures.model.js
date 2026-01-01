const { DataTypes } = require('sequelize');
const sequelize = require('../config/connection');

const Infrastructure = sequelize.define('Infrastructure', {
  title: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  image: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: 'infrastructures', // MySQL table name
  timestamps: true,
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
});

module.exports = Infrastructure;
