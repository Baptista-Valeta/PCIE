backend/
|__config/
|   |__database.js
|
|__src/
|   |__config/
|   |   |__auth.js                  -> Centralizar as configurações do JWT e do cookie.
|   |   |__cors.js                  -> Definir a comunicação autorizada entre Angular e Express.
|   |   |__database.js
|
|   |__controllers/
|   |__middlewares/
|   |__models/
|   |__modules/
|   |   |__auth/
|   |       |__auth.routes.js
|   |       |__auth.controller.js
|   |       |__auth.service.js
|   |       |__auth.validator.js
|   |__repositories/
|   |__app.js/
|   |__server.js/
|
|__database/
|   |__migrations/
|   |__seeders/
|
|__.sequelizerc
|__.env
|__.env.local
|__package.json