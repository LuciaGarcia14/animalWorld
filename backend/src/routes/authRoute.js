const express = require("express");
const router = express.Router();

const authController = require("../controller/authController");
const usersController = require("../controller/usersController");
const { verify_token } = require("../middlewares/authMiddleware");

router.post("/register", authController.register);
router.post("/login", authController.login);

router.get("/me", verify_token(), authController.getMe);

router.get("/all", verify_token(["protectora", "user"]), usersController.getAll);

module.exports = router;
