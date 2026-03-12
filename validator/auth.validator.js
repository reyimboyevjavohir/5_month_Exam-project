const Joi = require("joi");

const registerValidator = Joi.object({
  fullName: Joi.string().min(3).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(5).max(30).required(),
  phone: Joi.string().allow("", null),
  role: Joi.string().valid("admin", "user")
});

const verifyValidator = Joi.object({
  email: Joi.string().email().required(),
  otp: Joi.string().length(6).required()
});

const loginValidator = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const refreshValidator = Joi.object({
  refreshToken: Joi.string().required()
});

const forgotPasswordStartValidator = Joi.object({
  email: Joi.string().email().required()
});

const forgotPasswordFinishValidator = Joi.object({
  email: Joi.string().email().required(),
  otp: Joi.string().length(6).required(),
  newPassword: Joi.string().min(5).max(30).required()
});

module.exports = {
  registerValidator,
  verifyValidator,
  loginValidator,
  refreshValidator,
  forgotPasswordStartValidator,
  forgotPasswordFinishValidator
};