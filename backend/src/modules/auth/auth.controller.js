const { sendSuccessResponse } = require("../../utils/sendSuccessResponse");
const { LoginService } = require("./auth.service");

const Login = async (request, response) => {
   console.log('[GET] /auth/login');
   
   const auth_service = await LoginService(request);
   return sendSuccessResponse(response, '/auth Login', auth_service);
};


module.exports = {
   Login
};