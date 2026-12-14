const app = require("./app");
const sequelize = require("./config/sequelize");

require('./models');
const { UtilizadorModel, ProfessorModel, EncarregadoModel, EncarregadoAlunoModel } = require("./models");

const PORT = process.env.PORT || 3500;

async function ServerInit() {
   try{
      await sequelize.authenticate();
      console.log('Banco de dados conectado!');

      // const table = await EncarregadoModel.findAll({
      //    include: 'Aluno'
      // });
      
      // for (const key of table) {

      //    console.log(key)         
      // }

      app.listen(PORT, () => {
         console.log('Server is running of http://localhost:' + PORT + '/pcie');
      });
   }catch(err) {
      console.error('Erro ao iniciar o servidor', err.message);

      process.exit(1);
   };
};

ServerInit();