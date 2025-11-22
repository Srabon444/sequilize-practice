const { Sequelize } = require('sequelize');

// Database configuration
const config = {
  development: {
    username: 'postgres',
    password: 'postgres',
    database: 'sequelize_db',
    host: 'localhost',
    port: 5432,
    dialect: 'postgres',
    logging: console.log, // Set to false to disable SQL logging
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  },
  test: {
    username: 'postgres',
    password: 'postgres',
    database: 'sequelize_db_test',
    host: 'localhost',
    port: 5432,
    dialect: 'postgres',
    logging: false
  },
  production: {
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_NAME || 'sequelize_db',
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: false
  }
};

module.exports = config;