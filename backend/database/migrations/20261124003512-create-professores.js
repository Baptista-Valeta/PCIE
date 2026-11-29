'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('Professores', { 
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      utilizador_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        unique: true
      },
      telefone: {
        type: Sequelize.STRING(30),
        allowNull: false
      },
      numero_agente: {
        type: Sequelize.STRING(70),
        unique: true,
        allowNull: true
      }
    }, {
      timestamps: false,
      tableName: 'Professores'  
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('Professores');
  }
};
