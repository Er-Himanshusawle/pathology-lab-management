const express = require("express")
const { body } = require("express-validator")
const AdminController = require("../controllers/AdminController")
const AuthController = require("../controllers/AuthController")

const router = express.Router()

// @route   GET /api/admin/dashboard
// @desc    Get admin dashboard statistics
// @access  Private (Admin only)
router.get("/dashboard", AuthController.protect, AuthController.restrictTo("admin"), AdminController.getDashboardStats)

// @route   GET /api/admin/patients
// @desc    Get all patients with pagination and filters
// @access  Private (Admin/Staff)
router.get(
  "/patients",
  AuthController.protect,
  AuthController.restrictTo("admin", "staff"),
  AdminController.getPatients,
)

// @route   GET /api/admin/staff
// @desc    Get all staff members
// @access  Private (Admin only)
router.get("/staff", AuthController.protect, AuthController.restrictTo("admin"), AdminController.getStaff)

// @route   POST /api/admin/staff
// @desc    Create new staff member
// @access  Private (Admin only)
router.post(
  "/staff",
  AuthController.protect,
  AuthController.restrictTo("admin"),
  [
    body("name").trim().isLength({ min: 2, max: 100 }).withMessage("Name must be between 2 and 100 characters"),
    body("email").isEmail().normalizeEmail().withMessage("Please enter a valid email"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
    body("role").isIn(["staff", "admin"]).withMessage("Role must be staff or admin"),
    body("phone").isMobilePhone("en-IN").withMessage("Please enter a valid Indian phone number"),
  ],
  AdminController.createStaff,
)

// @route   PUT /api/admin/users/:id
// @desc    Update user (patient or staff) details
// @access  Private (Admin only)
router.put(
  "/users/:id",
  AuthController.protect,
  AuthController.restrictTo("admin"),
  [
    body("name")
      .optional()
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage("Name must be between 2 and 100 characters"),
    body("phone").optional().isMobilePhone("en-IN").withMessage("Please enter a valid Indian phone number"),
    body("isActive").optional().isBoolean().withMessage("Active status must be boolean"),
    body("role").optional().isIn(["patient", "staff", "admin"]).withMessage("Invalid role"),
  ],
  AdminController.updateUser,
)

// @route   DELETE /api/admin/users/:id
// @desc    Deactivate user account
// @access  Private (Admin only)
router.delete("/users/:id", AuthController.protect, AuthController.restrictTo("admin"), AdminController.deactivateUser)

// @route   GET /api/admin/analytics
// @desc    Get detailed analytics data
// @access  Private (Admin only)
router.get("/analytics", AuthController.protect, AuthController.restrictTo("admin"), AdminController.getAnalytics)

module.exports = router
