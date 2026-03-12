class CategoryError extends Error {
  constructor(message = "Category xatosi", statusCode = 400) {
    super(message);
    this.name = "CategoryError";
    this.statusCode = statusCode;
  }
}

module.exports = CategoryError;