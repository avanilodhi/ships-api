// src/routes/ships.js
const express = require('express');
const router = express.Router();

const controller = require('../controllers/shipsController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const { shipSchema } = require('../validators/shipValidator');

// Routes
router.get('/', controller.listShips); 
router.get('/:id', controller.getShipById);

router.post('/', auth, validate(shipSchema), controller.createShip);
router.put('/:id', auth, validate(shipSchema), controller.updateShip);
router.delete('/:id', auth, controller.deleteShip);

module.exports = router;
