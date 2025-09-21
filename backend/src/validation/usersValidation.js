const { param, validationResult } = require("express-validator");

const validateResult = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const getUserByIdValidation = [
  param("id").isMongoId().withMessage("ID de usuario inválido"),
  validateResult
];

module.exports = { getUserByIdValidation };
