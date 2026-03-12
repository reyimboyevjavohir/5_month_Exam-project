const router = require("express").Router();

const {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
  getCarsByCategory
} = require("../controller/category.controller");

const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/role.middleware");
const validate = require("../middleware/validate.middleware");
const {
  createCategoryValidator,
  updateCategoryValidator
} = require("../validator/category.validator");

router.get("/", getAllCategories);
router.get("/:id", getCategoryById);
router.get("/:id/cars", getCarsByCategory);

router.post("/", authMiddleware, roleMiddleware("admin"), validate(createCategoryValidator), createCategory);
router.put("/:id", authMiddleware, roleMiddleware("admin"), validate(updateCategoryValidator), updateCategory);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteCategory);

module.exports = router;