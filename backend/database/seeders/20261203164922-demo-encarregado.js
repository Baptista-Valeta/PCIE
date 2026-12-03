'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Encarregados', [{
      utilizador_id: 1,
      telefone: '935314504',
      endereco: 'Morro-Bento/Gameki',
    }], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Encarregados', null, {});
  }
};
