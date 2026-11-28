const { AlunoModel } = require("./aluno");
const { EncarregadoModel } = require("./encarregado");
const { EncarregadoAlunoModel } = require("./encarregadoAluno");
const { ProfessorModel } = require("./professor");
const { UtilizadorModel } = require("./utilizador");


const models = {
   Aluno: AlunoModel,
   Encarregado: EncarregadoModel,
   EncarregadoAluno: EncarregadoAlunoModel,
   Professor: ProfessorModel,
   Uitlizador: UtilizadorModel
};

module.exports = models;
