const { verifyAccessToken } = require("../utils/jwt");
const AuthError = require("../error/auth.error");
const User = require("../schema/user.schema");

async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AuthError("Token topilmadi", 401);
    }

    const token = authHeader.split(" ")[1];
    const decoded = verifyAccessToken(token);

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      throw new AuthError("Foydalanuvchi topilmadi", 401);
    }

    req.user = user;
    next();
  } catch (error) {
    next(new AuthError(error.message || "Noto'g'ri token", 401));
  }
}

module.exports = authMiddleware;