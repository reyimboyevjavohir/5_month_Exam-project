const ValidationError = require("../error/validation.error");

function validate(schema) {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, {
      abortEarly: false
    });

    if (error) {
      const message = error.details.map((item) => item.message).join(", ");
      return next(new ValidationError(message, 422));
    }

    next();
  };
}

module.exports = validate;