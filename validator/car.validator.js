const Joi = require("joi");

const createCarValidator = Joi.object({
  category: Joi.string().required(),
  name: Joi.string().min(2).max(100).required(),
  price: Joi.number().required(),
  gearbox: Joi.string().required(),
  tinting: Joi.string().allow("", null),
  motor: Joi.string().required(),
  year: Joi.number().required(),
  color: Joi.string().required(),
  distance: Joi.number().required(),
  description: Joi.string().required(),
  outerImage: Joi.string().allow("", null),
  innerImage: Joi.string().allow("", null),
  modelImage: Joi.string().allow("", null)
});

const updateCarValidator = Joi.object({
  category: Joi.string(),
  name: Joi.string().min(2).max(100),
  price: Joi.number(),
  gearbox: Joi.string(),
  tinting: Joi.string().allow("", null),
  motor: Joi.string(),
  year: Joi.number(),
  color: Joi.string(),
  distance: Joi.number(),
  description: Joi.string(),
  outerImage: Joi.string().allow("", null),
  innerImage: Joi.string().allow("", null),
  modelImage: Joi.string().allow("", null),
  isLiked: Joi.boolean()
}).min(1);

module.exports = {
  createCarValidator,
  updateCarValidator
};