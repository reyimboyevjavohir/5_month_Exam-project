const router = require("express").Router();

const {
  createCar,
  getAllCars,
  getCarById,
  updateCar,
  deleteCar,
  toggleLikeCar
} = require("../controller/car.controller");

const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/role.middleware");
const validate = require("../middleware/validate.middleware");
const {
  createCarValidator,
  updateCarValidator
} = require("../validator/car.validator");

router.get("/", getAllCars);
router.get("/:id", getCarById);
router.patch("/:id/like", authMiddleware, toggleLikeCar);

router.post("/", authMiddleware, roleMiddleware("admin"), validate(createCarValidator), createCar);
router.put("/:id", authMiddleware, roleMiddleware("admin"), validate(updateCarValidator), updateCar);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteCar);

module.exports = router;