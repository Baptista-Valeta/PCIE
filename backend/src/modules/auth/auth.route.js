const { Login } = require('./auth.controller');
const AuthLoginValidator = require('./auth.validator');

const authRoute = (router) => {
   router.post('/auth/login', AuthLoginValidator, Login);
};

module.exports = authRoute;