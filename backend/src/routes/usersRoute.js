
const express = require("express");
const router = express.Router();
const usersController = require("../controller/usersController");
const verifyToken = require("../middleware/auth");

router.get("/me", verifyToken, usersController.getMyProfile);

router.get("/all", verifyToken, usersController.getAll);

module.exports = router;
