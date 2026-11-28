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
      }
      }, {
        timestamps: true,
        tableName: 'Utilizadores'
      });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('Utilizadores');
  }
};
