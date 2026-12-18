'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Professores', [{
      utilizador_id: 1,
      telefone: '123456789',
      numero_agente: 'AG12345',
    }], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Professores', null, {});
  }
};