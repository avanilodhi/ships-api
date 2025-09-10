const Joi = require('joi');

const shipSchema = Joi.object({
  name: Joi.string().trim().min(1).required(),
  departureTime: Joi.string().isoDate().required().label('departureTime (ISO date)'),
  captainEmail: Joi.string().email().required(),
  capacity: Joi.number().integer().min(1).optional()
});

module.exports = {
  shipSchema
};
