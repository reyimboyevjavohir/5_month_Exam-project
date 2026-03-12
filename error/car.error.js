class CarError extends Error {
  constructor(message = "mashina  xaridi xatosi xatosi", statusCode = 400) {
    super(message);
    this.name = "CarError";
    this.statusCode = statusCode;
  }
}

module.exports = CarError;