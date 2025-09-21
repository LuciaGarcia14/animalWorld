const express = require("express");
const router = express.Router();
const { verify_token } = require("../middlewares/authMiddleware");
const animalsController = require("../controller/animalsController");
const upload = require("../middlewares/uploadMiddleware")

const {
  createAnimalValidation,
  updateAnimalValidation,
  getByShelterValidation,
  removeAnimalValidation,
} = require("../validation/animalsValidation");

router.get("/", animalsController.getAll);
router.get("/shelter/:shelterId", getByShelterValidation, animalsController.getByShelter);
router.get("/mine", verify_token(["protectora"]), animalsController.getMine);
router.post("/", verify_token(["protectora"]), upload.single("photo"), createAnimalValidation, animalsController.create);
router.put("/:id", verify_token(["protectora"]), upload.single("photo"), updateAnimalValidation, animalsController.update);
router.delete("/:id", verify_token(["protectora"]), removeAnimalValidation, animalsController.remove);

module.exports = router;
