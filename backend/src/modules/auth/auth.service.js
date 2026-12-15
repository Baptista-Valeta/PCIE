const { GetUser } = require("../../repositories/auth.repository");

const LoginService = async (request) => {
   console.log('LoginService');
   console.log(request.body)
      

   const user_exist = await GetUser(request.body.email);

   console.log('user',user_exist);

   // Verificar o email inserido no banco
   if(!user_exist) {
   const error = new Error('Email ou senha incorreta!');
   error.statusCode = 404;

      throw error;
   };

   const is_senha = request.body.senha === user_exist.senha ? true : false;

   if(!is_senha) {
      throw error;
   };

   return user_exist;
};


module.exports = {
   LoginService
};