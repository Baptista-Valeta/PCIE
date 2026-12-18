const bcrypt = require('bcrypt');

const { GenerateToken } = require("../../middlewares/authenticate.middleware");
const { VerifyUserExist, RegisterUtilizador, CreateEncarregado, CreateProfessor } = require("../../repositories/auth.repository");

let user_exist;
const error = new Error();

// Return token de acesso
const LoginService = async (request) => {
   console.log('LoginService');
   console.log(request.body)
      

   user_exist = await VerifyUserExist(request.body.email);
   error.message = 'Email ou senha inválida';

   // Verificar o email inserido no banco
   if(!!user_exist === false) {
      error.statusCode = 404;
      throw error;
   };

   
   const is_senha = await bcrypt.compare(request.body.senha, user_exist.senha);

   console.log('senha', is_senha);

   if(is_senha == false) {
      error.statusCode = 400;
      throw error;
   };

   const generate_token = GenerateToken({
      id: user_exist.id,
      nome: user_exist.name,
      perfil: user_exist.perfil,
      estado: user_exist.estado
   });

   return generate_token;
};

const RegisterService = async (request) => {
   const tipo = request.params.type;
   const { nome, email, senha, perfil, estado, telefone, endereco, numero_agente } = request.body;
   user_exist = await VerifyUserExist(email);

   // console.log('user_exists', user_exist);
   if(!!user_exist) {
      error.statusCode = 400;
      error.message = 'Email já cadastrado';
      throw error;
   };
   
   console.log('parametros da url',tipo);
   const hashed_senha = await bcrypt.hash(senha, 10);
   const utilizador = await RegisterUtilizador({
      nome: nome,
      email: email,
      senha: hashed_senha,
      perfil: tipo,
      estado: estado
   });

   if(tipo === 'encarregado') {
      const encarregado = await CreateEncarregado({
         utilizador_id: utilizador.id,
         telefone: telefone,
         endereco: endereco
      });
   }else if (tipo === 'professor') {
      const professor = await CreateProfessor({
         utilizador_id: utilizador.id,
         numero_agente: numero_agente, 
         telefone: telefone
      })
   };

   return utilizador;
};

module.exports = {
   LoginService,
   RegisterService
};