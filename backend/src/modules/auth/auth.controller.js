const { sendSuccessResponse } = require("../../utils/sendSuccessResponse");
const { RegisterService } = require("./auth.service");
const { LoginService } = require("./auth.service");

const Login = async (request, response) => {
   console.log('[GET] /auth/login');
   
   const auth_service = await LoginService(request);
   
   return sendSuccessResponse(response, 'token', auth_service);
};

const Register = async (request, response) => {
   console.log('[GET] /auth/register/'+request.params.type);
   const register_service = await RegisterService(request);

   sendSuccessResponse(response, 'Registro de usuários', register_service, 201);
};

module.exports = {
   Login,
   Register
};