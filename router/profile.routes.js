const router = require("express").Router();

const {
  getProfile,
  updateProfile,
  changePassword,
  deleteProfile
} = require("../controller/profile.controller");

const authMiddleware = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");
const {
  updateProfileValidator,
  changePasswordValidator
} = require("../validator/profile.validator");

router.get("/", authMiddleware, getProfile);
router.put("/", authMiddleware, validate(updateProfileValidator), updateProfile);
router.put("/change-password", authMiddleware, validate(changePasswordValidator), changePassword);
router.delete("/", authMiddleware, deleteProfile);

module.exports = router;