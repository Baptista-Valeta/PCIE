const { UtilizadorModel, EncarregadoModel, ProfessorModel } = require("../models");

const VerifyUserExist = (email) => {
   return UtilizadorModel.findOne({
      where: {
         email: email
      },
   });
};

const RegisterUtilizador = (payload) => {
   return UtilizadorModel.create(payload);
};

const CreateEncarregado = (payload) => {
   return EncarregadoModel.create(payload);
};

const CreateProfessor = (payload) => {
   return ProfessorModel.create(payload);
};

module.exports = {
   VerifyUserExist,
   RegisterUtilizador,
   CreateEncarregado,
   CreateProfessor
};
