const Joi = require("joi");

const updateProfileValidator = Joi.object({
  fullName: Joi.string().min(3).max(100),
  phone: Joi.string().allow("", null)
}).min(1);

const changePasswordValidator = Joi.object({
  oldPassword: Joi.string().required(),
  newPassword: Joi.string().min(5).max(30).required()
});

module.exports = {
  updateProfileValidator,
  changePasswordValidator
};
