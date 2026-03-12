const router = require("express").Router();

router.use("/auth", require("./auth.routes"));
router.use("/categories", require("./category.routes"));
router.use("/cars", require("./car.routes"));
router.use("/profile", require("./profile.routes"));

module.exports = router;