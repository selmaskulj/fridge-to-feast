const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/register', authController.registracija);
router.post('/login', authController.prijava);
router.get('/korisnik/:id', authController.dohvatiKorisnika);

module.exports = router;