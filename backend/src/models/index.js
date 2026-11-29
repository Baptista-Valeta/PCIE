const { UtilizadorModel }  = require("./utilizador");
const { ProfessorModel } = require("./professor");
const { EncarregadoModel } = require("./encarregado");
const { AlunoModel } = require("./aluno");
const { EncarregadoAlunoModel } = require("./encarregadoAluno");


// Utilizador 1:1 Professor
UtilizadorModel.hasOne(ProfessorModel, {
   foreignKey: "utilizador_id",
   as: "Professor"
});

ProfessorModel.belongsTo(UtilizadorModel, {
   foreignKey: "utilizador_id",
   as: "Utilizador"
});

// Utilizador 1:1 Encarregado
UtilizadorModel.hasOne(EncarregadoModel, {
   foreignKey: "utilizador_id",
   as: "Encarregado"
});

EncarregadoModel.belongsTo(UtilizadorModel, {
   foreignKey: "utilizador_id",
   as: "Utilizador"
});

// Aluno N:N Encarregado (EncarregadoAluno N:1 Encarregado | EncarregadoAluno N:1 Aluno)
EncarregadoModel.belongsToMany(AlunoModel, {
   through: EncarregadoAlunoModel, // Representa a tabela intermediária da associação
   foreignKey: "encarregado_id",
   otherKey: "aluno_id",
   as: "Aluno"
});

AlunoModel.belongsToMany(EncarregadoModel, {
   through: EncarregadoAlunoModel,
   foreignKey: "aluno_id",
   otherKey: "encarregado_id",
   as: "Encarregado"
});

module.exports = {
   UtilizadorModel,
   ProfessorModel,
   EncarregadoModel,
   AlunoModel,
   EncarregadoAlunoModel
};