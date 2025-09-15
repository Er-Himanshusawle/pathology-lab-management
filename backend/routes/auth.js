const express = require("express")
const { body } = require("express-validator")
const AuthController = require("../controllers/AuthController")

const router = express.Router()

// @route   POST /api/auth/signup
// @desc    Register a new user (patient by default)
// @access  Public
router.post(
  "/signup",
  [
    body("name").trim().isLength({ min: 2, max: 100 }).withMessage("Name must be between 2 and 100 characters"),
    body("email").isEmail().normalizeEmail().withMessage("Please enter a valid email"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
    body("phone").optional().isMobilePhone("en-IN").withMessage("Please enter a valid Indian phone number"),
  ],
  AuthController.signup,
)

// @route   POST /api/auth/login
// @desc    Login user and return JWT token
// @access  Public
router.post(
  "/login",
  [
    body("email").isEmail().normalizeEmail().withMessage("Please enter a valid email"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  AuthController.login,
)

// @route   POST /api/auth/logout
// @desc    Logout user
// @access  Private
router.post("/logout", AuthController.logout)

// @route   GET /api/auth/me
// @desc    Get current user profile
// @access  Private
router.get("/me", AuthController.protect, AuthController.getMe)

// @route   PUT /api/auth/profile
// @desc    Update user profile
// @access  Private
router.put(
  "/profile",
  AuthController.protect,
  [
    body("name")
      .optional()
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage("Name must be between 2 and 100 characters"),
    body("phone").optional().isMobilePhone("en-IN").withMessage("Please enter a valid Indian phone number"),
    body("dateOfBirth").optional().isISO8601().withMessage("Please enter a valid date"),
    body("gender").optional().isIn(["male", "female", "other"]).withMessage("Invalid gender"),
  ],
  AuthController.updateMe,
)

// @route   POST /api/auth/change-password
// @desc    Change user password
// @access  Private
router.post(
  "/change-password",
  AuthController.protect,
  [
    body("currentPassword").notEmpty().withMessage("Current password is required"),
    body("newPassword").isLength({ min: 6 }).withMessage("New password must be at least 6 characters long"),
  ],
  AuthController.changePassword,
)

// @route   GET /api/auth/verify-token
// @desc    Verify if token is valid
// @access  Private
router.get("/verify-token", AuthController.protect, (req, res) => {
  res.status(200).json({
    status: "success",
    data: {
      valid: true,
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
      },
    },
  })
})

module.exports = router
