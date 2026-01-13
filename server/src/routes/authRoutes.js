const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  logoutUser,
} = require('../controllers/authController');
const { registerValidationRules, loginValidationRules, validate } = require('../middleware/validationMiddleware');

router.post('/register', registerValidationRules, validate, registerUser);
router.post('/login', loginValidationRules, validate, loginUser);
router.post('/logout', logoutUser);

module.exports = router;
