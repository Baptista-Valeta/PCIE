'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  // Migration para criar a tabela "perfil" no banco de dados
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('perfil', { 
      id: Sequelize.INTEGER,
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      nome: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('perfil');
  }
}

