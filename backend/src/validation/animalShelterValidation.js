const { body, param, validationResult } = require("express-validator");

const validateResult = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const createAnimalShelterValidation = [
  body("name")
    .notEmpty().withMessage("El nombre es obligatorio")
    .isString().withMessage("El nombre debe ser un texto")
    .isLength({ min: 3 }).withMessage("El nombre debe tener al menos 3 caracteres"),

  body("email")
    .notEmpty().withMessage("El email es obligatorio")
    .isEmail().withMessage("El email debe ser válido"),

  body("city")
    .notEmpty().withMessage("La ciudad es obligatoria")
    .isString().withMessage("La ciudad debe ser un texto")
    .isLength({ min: 3 }).withMessage("La ciudad debe tener al menos 3 caracteres"),

  body("description")
    .optional()
    .isString().withMessage("La descripción debe ser un texto"),

  validateResult,
];

const getAnimalShelterByIdValidation = [
  param("id")
    .notEmpty().withMessage("El ID de la protectora es obligatorio")
    .isMongoId().withMessage("El ID no es válido"),
  validateResult,
];

const deleteAnimalShelterValidation = [
  param("id")
    .notEmpty().withMessage("El ID de la protectora es obligatorio")
    .isMongoId().withMessage("El ID no es válido"),
  validateResult,
];

const updateMyShelterValidation = [
  body("name")
    .optional()
    .isString().withMessage("El nombre debe ser un texto")
    .isLength({ min: 3 }).withMessage("El nombre debe tener al menos 3 caracteres"),

  body("email").optional().isEmail().withMessage("El email debe ser válido"),

  body("city")
    .optional()
    .isString().withMessage("La ciudad debe ser un texto")
    .isLength({ min: 3 }).withMessage("La ciudad debe tener al menos 3 caracteres"),

  body("description")
    .optional()
    .isString().withMessage("La descripción debe ser un texto"),

  validateResult,
];

const updateAnimalShelterByIdValidation = [
  param("id")
    .notEmpty().withMessage("El ID de la protectora es obligatorio")
    .isMongoId().withMessage("El ID no es válido"),
  ...updateMyShelterValidation, 
];

module.exports = {
  createAnimalShelterValidation,
  getAnimalShelterByIdValidation,
  deleteAnimalShelterValidation,
  updateMyShelterValidation,
  updateAnimalShelterByIdValidation,
};
