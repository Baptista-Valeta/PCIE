const { Login, Register } = require('./auth.controller');
const { AuthLoginValidator, AuthRegisterValidator } = require('./auth.validator');

const AuthRoute = (router) => {
   router.post('/auth/login', AuthLoginValidator, Login);

   router.post('/auth/register/:type', AuthRegisterValidator, Register);
};

module.exports = AuthRoute;