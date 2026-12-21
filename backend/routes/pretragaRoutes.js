const express = require('express');
const router = express.Router();
const pretragaController = require('../controllers/pretragaController');

router.post('/', pretragaController.pretraziRecepte);

module.exports = router;