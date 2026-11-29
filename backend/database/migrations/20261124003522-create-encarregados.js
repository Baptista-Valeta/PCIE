'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('Encarregados', { 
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
      endereco: {
        type: Sequelize.STRING,
        allowNull: true
      }
  }, {
      timestamps: false,
      tableName: "Encarregados"
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('Encarregados');
  }
};
