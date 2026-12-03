const app = require("./app");
const sequelize = require("./config/sequelize");

require('./models');
const { UtilizadorModel, ProfessorModel, EncarregadoModel, EncarregadoAlunoModel } = require("./models");

const PORT = process.env.PORT || 3500;

async function ServerInit() {
   try{
      await sequelize.authenticate();
      console.log('Banco de dados conectado!');

      const table = await EncarregadoModel.findAll({
         include: 'Aluno'
      });
      let valores = {};
      
      for (const key of table) {

         console.log(key)         
      }

      // for(let data of utilizador) {
      //    valores.id = data.id,
      //    valores.nome = data.nome,
      //    valores.email = data.email,
      //    valores.senha = data.senha,
      //    valores.perfil = data.perfil,
      //    valores.estado = data.estado,
      //    valores.telefone = data.Professor.telefone,
      //    valores.numero_agente = data.Professor.numero_agente,
      //    valores.criado = data.data_criacao,
      //    valores.atualizado = data.data_atualizacao
      // };

      console.log(valores);

      app.listen(PORT, () => {
         console.log('Server is running of http://localhost:' + PORT + '/pcie');
      });
   }catch(err) {
      console.error('Erro ao iniciar o servidor', err.message);

      process.exit(1);
   };
};

ServerInit();