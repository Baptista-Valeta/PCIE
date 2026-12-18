const jwt = require('jsonwebtoken');

const AuthConfig = require('../config/auth');
const { GetUser } = require('../repositories/auth.repository');

const AuthenticateMiddleware = async (req, res, next) => {
   const token = res.cookie.token;
   const error = new Error();

   console.log('Token:', token);

   if(!token) {
      error.statusCode = 401;
      error.message = 'Token não fornecido';
      return next(error);
   };

   const decode = VerifyToken(token);
   console.log('Token is valid?', decode);

   if(!decode) {
      error.statusCode = 401;
      error.message = 'Token Inválido';
      next(error);
   };

   const user =  await GetUser(decode.id);

   console.log('Token User:', user);

   req.user = user;

   next();
};

// Verificar token
const VerifyToken = (token) => {
   console.log('Chave', AuthConfig.jwt.secret);
   return jwt.verify(token, AuthConfig.jwt.secret);
};

// Gerar token
const GenerateToken = (payload) => {
   return jwt.sign(payload, AuthConfig.jwt.secret, {
      expiresIn: AuthConfig.jwt.expiresIn
   });
};

module.exports = {
   AuthenticateMiddleware,
   GenerateToken
};