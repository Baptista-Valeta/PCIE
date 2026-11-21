const Sequelize = require('sequelize');
const config_db = require('./config/database');

let connect_database = null;

const sequelize = async () => {
    console.log(connect_database);
    if(connect_database === null) {
        connect_database = new Sequelize(config_db);

        try{
            const connect = await connect_database; 
            console.info('Banco de dados conectado com sucesso!');
            return connect;
        } catch(error) {
            console.error("Erro ao conectar com banco", error);
        };
    };

    console.info('Banco de dados conectado!');
    return connect_database;
};

module.exports = sequelize;