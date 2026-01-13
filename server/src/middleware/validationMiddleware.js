const { check, validationResult } = require('express-validator');

// Validation rules for Registration
const registerValidationRules = [
  check('name', 'Name is required').not().isEmpty(),
  check('email', 'Please include a valid email').isEmail(),
  check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
];

// Validation rules for Login
const loginValidationRules = [
  check('email', 'Please include a valid email').isEmail(),
  check('password', 'Password is required').exists(),
];

// Middleware to check validation results
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  const extractedErrors = [];
  errors.array().map(err => extractedErrors.push({ [err.param]: err.msg }));

  return res.status(400).json({
    message: 'Validation failed',
    errors: errors.array(),
  });
};

module.exports = {
  registerValidationRules,
  loginValidationRules,
  validate,
};
