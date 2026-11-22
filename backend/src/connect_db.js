const Sequelize = require('sequelize');
const config_db = require('./config/database');
// const perfil = require("./models/perfil");

let connect_database = null;

const sequelize = async () => {
    if(connect_database === null) {
        connect_database = new Sequelize(config_db);
        try{
            await connect_database.authenticate();
            console.info('Banco de dados conectado com sucesso!');

            await Sequelize.define  

            // perfil(config_db, true)
            return connect_database;
        } catch(error) {
            console.error("Erro ao conectar com banco", error);
        };
    };

    console.info('Banco de dados conectado!');
    return connect_database;
};

module.exports = sequelize;