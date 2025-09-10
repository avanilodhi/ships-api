// simple in-memory store
const { v4: uuidv4 } = require('uuid');

const ships = [
  {
    id: uuidv4(),
    name: 'SS Enterprise',
    departureTime: new Date().toISOString(),
    captainEmail: 'captain1@example.com',
    capacity: 500
  },
  {
    id: uuidv4(),
    name: 'MV Horizon',
    departureTime: new Date(Date.now()+3600*1000).toISOString(),
    captainEmail: 'captain2@example.com',
    capacity: 300
  }
];

module.exports = {
  ships
};
