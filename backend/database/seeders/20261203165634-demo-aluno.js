'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {  
    await queryInterface.bulkInsert('Alunos', [{
      nome_completo: 'João Francisco',
      data_nascimento: '2008-08-05',
      genero: 'Masculino',
      numero_processo: '1234567890',
    }], {});

  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Alunos', null, {});
  }
};
