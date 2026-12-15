const AuthLoginValidator = (request, response, next) => {
   console.log('AuthLoginValidator')
   console.log('Dados da requisição',request.body);

   const { email, senha } = request.body;
   const error = new Error();
   error.statusCode = 400;

   if(!email || !senha) {  
      error.message = 'Forneça as credenciais de login!';
      return next(error);
   }else if(senha.length <= 4) {
      error.message = 'A senha deve possuir entre 8 a 16 caracteres!';
      return next(error);
   }else if(!email.includes('@')) {
      error.message = 'Email inválido!';
      return next(error);
   };

   next();
};


module.exports = AuthLoginValidator;