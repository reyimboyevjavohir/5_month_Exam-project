const Joi = require("joi");

const createCategoryValidator = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  image: Joi.string().allow("", null)
});

const updateCategoryValidator = Joi.object({
  name: Joi.string().min(2).max(100),
  image: Joi.string().allow("", null)
}).min(1);

module.exports = {
  createCategoryValidator,
  updateCategoryValidator
};