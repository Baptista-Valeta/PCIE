const express = require('express');

const base_route = require('./base');

const router = express.Router();

base_route(router);

module.exports = router;