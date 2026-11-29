'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('EncarregadoAluno', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      encarregado_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      aluno_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      grau_parentesco: {
        type: Sequelize.STRING(40),
        allowNull: true
      },
      responsavel_principal: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
        allowNull: true
      },
      estado: {
        type: Sequelize.ENUM("activo", "inactivo"),
        allowNull: false,
        defaultValue: "inactivo"
      }
    }, {
      timestamps: false,
      tableName: 'EncarregadoAluno',
      indexes: [
        {
          unique: true,
          fields: ["encarregado_id", "aluno_id"]
        }
      ]
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('EncarregadoAluno');
  }
};
