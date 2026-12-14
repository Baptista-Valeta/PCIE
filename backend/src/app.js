require('dotenv').config({
    path: '.env.local'
});
const express = require('express');
const cors = require('cors');
const helmet = require('helmet'); // Para enviar cabeçalhos http
const cookie_parser = require('cookie-parser');

const router = require('./routes/index');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler.middleware');

const app = express();

// configuração do cors
app.use(cors({
   origin: process.env.CLIENT_URL,
   methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
   allowedHeaders: ['Content-Type', 'Authorization']
}));

// middleware para interpretar json
app.use(express.json({
   limit: '1mb' // limite de tamanho do corpo da requisição
}));

app.use(cookie_parser());

// middleware para interpretar dados de formulário
app.use(express.urlencoded({
   extended: true,
   limit: '1mb'
}));

// Registro de Rotas
app.use('/pcie', router);

// Middleware para rotas inexistentes
app.use(notFound);

// Middleware global para erros
app.use(errorHandler);

// Exportar as configurações da aplicação express
module.exports = app;