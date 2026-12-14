const jwt_secret = process.env.JWT_SECRET;
const jwt_expiresIn = process.env.JWT_EXPIRES;
const cookie_name = process.env.AUTH_COOKIE_NAME || 'pcie_token';
const cookie_max = process.env.AUTH_COOKIE_MAX || 3600000;

const AuthConfig = {
   jwt: {
      secret: jwt_secret,
      expiresIn: jwt_expiresIn
   },
   cookie: {
      name: cookie_name,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: Number(cookie_max)
   }
};

module.exports = AuthConfig; 
