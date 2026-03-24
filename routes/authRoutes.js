const express = require("express");
const router = express.Router();

const { body } = require("express-validator");

const validate = require("../middleware/validateMiddleware");
const { register, login } = require("../controllers/authController");

// REGISTER VALIDATION
router.post(
  "/register",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be 6+ chars")
  ],
  validate,
  register
);

// LOGIN VALIDATION
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email required"),
    body("password").notEmpty().withMessage("Password required")
  ],
  validate,
  login
);

module.exports = router;