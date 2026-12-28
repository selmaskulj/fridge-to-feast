const express = require('express');
const router = express.Router();
const sastojakController = require('../controllers/sastojakController');

// Rute za upravljanje sastojcima recepata
router.get('/', sastojakController.getAll);
router.get('/recept/:receptId', sastojakController.getByReceptId);
router.post('/', sastojakController.create);
router.put('/:id', sastojakController.update);
router.delete('/:id', sastojakController.remove);

module.exports = router;