const express = require("express")
const { body } = require("express-validator")
const ServiceController = require("../controllers/ServiceController")
const AuthController = require("../controllers/AuthController")

const router = express.Router()

// @route   GET /api/services
// @desc    Get all active services
// @access  Public
router.get("/", ServiceController.getServices)

// @route   GET /api/services/categories
// @desc    Get all service categories
// @access  Public
router.get("/categories", ServiceController.getServiceCategories)

// @route   GET /api/services/:id
// @desc    Get service by ID
// @access  Public
router.get("/:id", ServiceController.getService)

// @route   GET /api/services/category/:category
// @desc    Get services by category
// @access  Public
router.get("/category/:category", ServiceController.getServicesByCategory)

// @route   POST /api/services
// @desc    Create new service (Admin/Staff only)
// @access  Private (Admin/Staff)
router.post(
  "/",
  AuthController.protect,
  AuthController.restrictTo("admin", "staff"),
  [
    body("name")
      .trim()
      .isLength({ min: 1, max: 200 })
      .withMessage("Service name is required and must be less than 200 characters"),
    body("code")
      .trim()
      .isLength({ min: 1, max: 20 })
      .withMessage("Service code is required and must be less than 20 characters"),
    body("category")
      .isIn([
        "Blood Test",
        "X-Ray",
        "MRI",
        "Ultrasound",
        "CT Scan",
        "Pathology",
        "Microbiology",
        "Biochemistry",
        "Hematology",
        "Other",
      ])
      .withMessage("Invalid category"),
    body("price").isNumeric().isFloat({ min: 0 }).withMessage("Price must be a positive number"),
    body("reportTime").trim().isLength({ min: 1 }).withMessage("Report time is required"),
  ],
  ServiceController.createService,
)

// @route   PUT /api/services/:id
// @desc    Update service
// @access  Private (Admin/Staff)
router.put(
  "/:id",
  AuthController.protect,
  AuthController.restrictTo("admin", "staff"),
  [
    body("name")
      .optional()
      .trim()
      .isLength({ min: 1, max: 200 })
      .withMessage("Service name must be less than 200 characters"),
    body("price").optional().isNumeric().isFloat({ min: 0 }).withMessage("Price must be a positive number"),
  ],
  ServiceController.updateService,
)

// @route   DELETE /api/services/:id
// @desc    Deactivate service
// @access  Private (Admin only)
router.delete("/:id", AuthController.protect, AuthController.restrictTo("admin"), ServiceController.deleteService)

module.exports = router
