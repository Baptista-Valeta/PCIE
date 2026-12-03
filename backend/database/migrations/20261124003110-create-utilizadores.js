'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('Utilizadores', { 
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nome: {
        type: Sequelize.STRING(120),
        allowNull: false
      },
      email: {
        type: Sequelize.STRING(180),
        unique: true,
        allowNull: false
      },
      senha: {
        type: Sequelize.STRING,
        allowNull: false
      },
      perfil: {
        type: Sequelize.ENUM('administrador', 'professor', 'encarregado'),
        allowNull: false,
        defaultValue: 'encarregado'        
      },
      estado: {
        type: Sequelize.ENUM('activo', 'inactivo'),
        allowNull: false,
        defaultValue: 'inactivo'
      },
      data_criacao: {
        type: Sequelize.DATE,
        defaultValue: new Date(),
        allowNull: false
      },
      data_atualizacao: {
        type: Sequelize.DATE,
        defaultValue: new Date(),
        allowNull: false
      }}, {
        timestamps: true,
        tableName: 'Utilizadores'
      });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('Utilizadores');
  }
};
