const router = require("express").Router();

const {
  register,
  verify,
  login,
  refreshToken,
  accessToken,
  logout,
  forgotPasswordStart,
  forgotPasswordFinish
} = require("../controller/auth.controller");

const validate = require("../middleware/validate.middleware");
const {
  registerValidator,
  verifyValidator,
  loginValidator,
  refreshValidator,
  forgotPasswordStartValidator,
  forgotPasswordFinishValidator
} = require("../validator/auth.validator");

router.post("/register", validate(registerValidator), register);
router.post("/verify", validate(verifyValidator), verify);
router.post("/login", validate(loginValidator), login);
router.post("/refresh-token", validate(refreshValidator), refreshToken);
router.get("/access-token", accessToken);
router.post("/logout", validate(refreshValidator), logout);
router.post("/forgot-password/start", validate(forgotPasswordStartValidator), forgotPasswordStart);
router.post("/forgot-password/finish", validate(forgotPasswordFinishValidator), forgotPasswordFinish);

module.exports = router;