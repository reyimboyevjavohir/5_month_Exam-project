class ValidationError extends Error {
  constructor(message = "Validatsiya  xatosi", statusCode = 422) {
    super(message);
    this.name = "ValidationError";
    this.statusCode = statusCode;
  }
}

module.exports = ValidationError;