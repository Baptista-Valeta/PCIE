'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Utilizadores', [{
      nome: 'Baptista Valeta',
      email: "valeta@gmail.com",
      senha: "develompment_web",
      perfil: "administrador",
      estado: "activo"
    }], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Utilizadores', null, {});
  }
};
