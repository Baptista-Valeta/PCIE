const express = require('express');

const base_route = require('./base');
const AuthRoute = require('../modules/auth/auth.route');

const router = express.Router();

base_route(router);
AuthRoute(router);

module.exports = router;  