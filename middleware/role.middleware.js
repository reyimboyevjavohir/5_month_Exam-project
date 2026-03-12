const AuthError = require("../error/auth.error");

function roleMiddleware(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AuthError("Avval tizimga kiring", 401));
    }

    if (!roles.includes(req.user.role)) {
      return next(new AuthError("Sizda ruxsat yo'q", 403));
    }

    next();
  };
}

module.exports = roleMiddleware;