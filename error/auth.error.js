class AuthError extends Error {
  constructor(message = "Auth xatosi", statusCode = 400) {
    super(message);
    this.name = "AuthError";
    this.statusCode = statusCode;
  }
}

module.exports = AuthError;