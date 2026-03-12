class NotFoundError extends Error {
  constructor(message = "Topilmadi", statusCode = 404) {
    super(message);
    this.name = "NotFoundError";
    this.statusCode = statusCode;
  }
}

module.exports = NotFoundError;