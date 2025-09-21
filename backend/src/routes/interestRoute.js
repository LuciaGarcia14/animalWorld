const express = require("express");
const router = express.Router();
const { verify_token } = require("../middlewares/authMiddleware");
const interestController = require("../controller/interestController");

router.post("/", verify_token(), interestController.createInterest);
router.delete("/", verify_token(), interestController.removeInterest);

router.get("/mine", verify_token(), interestController.getUserInterests);

router.get("/shelter/:shelterId", verify_token(), interestController.getShelterInterests);

module.exports = router;
