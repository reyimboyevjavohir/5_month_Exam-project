const NotFoundError = require("../error/notfound.error");

function notFoundMiddleware(req, res, next) {
  next(new NotFoundError(` mavjud bo'lmagan : ${req.originalUrl}`, 404));
}

function globalErrorMiddleware(err, req, res, next) {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    error: err.name || "ServerError",
    message: err.message || "Server xatosi"
  });
}

module.exports = {
  notFoundMiddleware,
  globalErrorMiddleware
};