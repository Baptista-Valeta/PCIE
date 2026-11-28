const Sequelize = require('sequelize');

const config = {
   username: process.env.DB_USER,
   password: process.env.DB_PASSWORD,
   database: process.env.DB_NAME,
   host: process.env.DB_HOST,
   port: process.env.DB_PORT,
   dialect: process.env.DB_DIALECT,
   logging: false,
};

let connect_database = null;

const sequelize = () => {
   if(connect_database === null) {
      connect_database = new Sequelize(config);
   };

   return connect_database;
};

module.exports = sequelize();