const express = require('express');
const router = express.Router();
const receptController = require('../controllers/receptController');

router.get('/', receptController.getAll);
router.get('/:id', receptController.getById);
router.post('/', receptController.create);
router.put('/:id', receptController.update);
router.delete('/:id', receptController.remove);

module.exports = router;