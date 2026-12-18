const error = new Error();
error.statusCode = 400;

const AuthLoginValidator = (request, response, next) => {
   console.log('AuthLoginValidator')
   console.log('Dados da requisição',request.body);

   const { email, senha } = request.body;

   if(!email || !senha) {  
      error.message = 'Forneça as credenciais de login!';
      return next(error);
   }else if(senha.length < 4) {
      error.message = 'A senha deve possuir entre 8 a 16 caracteres!';
      return next(error);
   }else if(!email.includes('@')) {
      error.message = 'Email inválido!';
      return next(error);
   };

   console.log('Dados do login Validados');
   next();
};

const AuthRegisterValidator = (request, response, next) => {
   console.log(request.body);
   const { nome, email, senha, perfil, estado, telefone, endereco, numero_agente } = request.body;

   if(!nome || !email || !senha) {
      error.message = 'Informações inválidas. Preencha todos os campos.';
      throw error;
   }else if (!email.includes('@')) {
      error.message = 'Email inválido.';
      throw error;
   }else if(senha.length <= 4) {
      error.message = 'Informações inválidas. Preencha todos os campos.';
      throw error;
   };
   
   if(request.params.type === 'encarregado' || request.params.type === 'professor') {
      if(!telefone) {
         error.message = 'Telefone inválido.';
         throw error;
      };

      if(request.params.type === 'professor') {
         if(!numero_agente) {
            error.message = 'Número de Agente inválido.';
            throw error;
         };
      };
   };

   const tipo = (request.params.type == 'encarregado' || 
      request.params.type == 'professor' ||
      request.params.type == 'administrador'
   ) ? true : false

   if(!tipo) {
      error.message = 'Parâmetro inválido';
      throw error;
   };

   console.log('Dados do cadastro validados');
   next();
};

module.exports = {
   AuthLoginValidator,
   AuthRegisterValidator
};