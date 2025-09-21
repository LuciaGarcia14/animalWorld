const express = require("express");
const router = express.Router();
const { verify_token } = require("../middlewares/authMiddleware");
const {
  getById,
  getMine,
  updateMine,
} = require("../controller/animalShelterController");

const {
  getAnimalShelterByIdValidation,
  updateMyShelterValidation,
} = require("../validation/animalShelterValidation");

router.get("/me", verify_token(["protectora"]), getMine);

router.put("/me", verify_token(["protectora"]), updateMyShelterValidation, updateMine);

router.get("/:id", getAnimalShelterByIdValidation, getById);

module.exports = router;
