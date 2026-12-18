'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('Alunos', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nome_completo: {
        type: Sequelize.STRING(160),
        allowNull: false
      },
      data_nascimento: {
        type: Sequelize.DATEONLY,
        allowNull: true,
      },
      genero: {
        type: Sequelize.ENUM("Masculino", "Feminino"),
        defaultValue: 'Masculino',
        allowNull: true
      },
      numero_processo: {
        type: Sequelize.STRING(70),
        unique: true,
        allowNull: false
      },
      estado: {
        type: Sequelize.ENUM('activo', 'inactivo'),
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
      }
    }, {
      timestamps: true,
      tableName: "Alunos"
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('Alunos');
  }
};
