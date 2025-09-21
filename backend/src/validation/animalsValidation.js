const { body, param, validationResult } = require("express-validator");

const validateResult = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const createAnimalValidation = [
  body("name").notEmpty().withMessage("El nombre es obligatorio"),
  body("species").notEmpty().withMessage("La especie es obligatoria"),
  body("age").isNumeric().withMessage("La edad debe ser un número"),
  body("description").optional().isString().withMessage("La descripción debe ser texto"),
  // Middleware para convertir age a número si viene como string
  (req, res, next) => {
    if (req.body.age && typeof req.body.age === 'string') {
      req.body.age = parseInt(req.body.age);
    }
    next();
  },
  validateResult,
];

const updateAnimalValidation = [
  param("id").isMongoId().withMessage("ID de animal inválido"),
  body("name").optional().notEmpty().withMessage("El nombre no puede estar vacío"),
  body("species").optional().notEmpty().withMessage("La especie no puede estar vacía"),
  body("age").optional().isNumeric().withMessage("La edad debe ser un número"),
  body("description").optional().isString().withMessage("La descripción debe ser texto"),
  // Middleware para convertir age a número si viene como string
  (req, res, next) => {
    if (req.body.age && typeof req.body.age === 'string') {
      req.body.age = parseInt(req.body.age);
    }
    next();
  },
  validateResult,
];

const getByShelterValidation = [
  param("shelterId").isMongoId().withMessage("ID de protectora inválido"),
  validateResult,
];

const removeAnimalValidation = [
  param("id").isMongoId().withMessage("ID de animal inválido"),
  validateResult,
];

module.exports = {
  createAnimalValidation,
  updateAnimalValidation,
  getByShelterValidation,
  removeAnimalValidation,
};
