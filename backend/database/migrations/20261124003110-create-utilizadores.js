'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('Utilizadores', { 
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nome: {
        type: DataTypes.STRING(120),
        allowNull: false
      },
      email: {
        type: DataTypes.STRING(180),
        unique: true,
        allowNull: false
      },
      senha: {
        type: DataTypes.STRING,
        allowNull: false
      },
      perfil: {
        type: DataTypes.ENUM('administrador', 'professor', 'encarregado'),
        allowNull: false,
        defaultValue: 'encarregado'        
      },
      estado: {
        type: DataTypes.ENUM('activo', 'inactivo'),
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
