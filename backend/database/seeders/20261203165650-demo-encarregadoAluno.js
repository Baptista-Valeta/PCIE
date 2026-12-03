'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('EncarregadoAluno', [{
      encarregado_id: 1,
      aluno_id: 1,
      grau_parentesco: 'Pai',
      responsavel_principal: true,
    }], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('EncarregadoAluno', null, {});
  }
};
