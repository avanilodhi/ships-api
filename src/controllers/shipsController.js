const { ships } = require('../models/shipsModel');
const { v4: uuidv4 } = require('uuid');

function listShips(req, res) {
  res.json({ data: ships });
}

function getShipById(req, res) {
  const { id } = req.params;
  const ship = ships.find(s => s.id === id);
  if (!ship) return res.status(404).json({ error: 'Ship not found' });
  res.json({ data: ship });
}

function createShip(req, res) {
  const newShip = { id: uuidv4(), ...req.body };
  ships.push(newShip);
  res.status(201).json({ data: newShip });
}

function updateShip(req, res) {
  const { id } = req.params;
  const index = ships.findIndex(s => s.id === id);
  if (index === -1) return res.status(404).json({ error: 'Ship not found' });
  ships[index] = { ...ships[index], ...req.body };
  res.json({ data: ships[index] });
}

function deleteShip(req, res) {
  const { id } = req.params;
  const index = ships.findIndex(s => s.id === id);
  if (index === -1) return res.status(404).json({ error: 'Ship not found' });
  const removed = ships.splice(index, 1)[0];
  res.json({ message: 'Ship deleted', data: removed });
}

module.exports = {
  listShips,
  getShipById,
  createShip,
  updateShip,
  deleteShip
};
