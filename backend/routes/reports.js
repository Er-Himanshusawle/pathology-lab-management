const express = require("express")
const { body } = require("express-validator")
const ReportController = require("../controllers/ReportController")
const AuthController = require("../controllers/AuthController")

const router = express.Router()

// @route   POST /api/reports
// @desc    Upload a report (PDF file upload, linked to patient & booking)
// @access  Private (Staff/Admin)
router.post(
  "/",
  AuthController.protect,
  AuthController.restrictTo("staff", "admin"),
  ReportController.uploadMiddleware,
  [
    body("booking").isMongoId().withMessage("Valid booking ID is required"),
    body("patient").isMongoId().withMessage("Valid patient ID is required"),
    body("service").isMongoId().withMessage("Valid service ID is required"),
    body("summary").optional().isLength({ max: 2000 }).withMessage("Summary cannot exceed 2000 characters"),
    body("recommendations")
      .optional()
      .isLength({ max: 2000 })
      .withMessage("Recommendations cannot exceed 2000 characters"),
    body("results").optional().isArray().withMessage("Results must be an array"),
  ],
  ReportController.createReport,
)

// @route   GET /api/reports
// @desc    Get all reports (staff/admin) or patient's own reports
// @access  Private
router.get("/", AuthController.protect, ReportController.getReports)

// @route   GET /api/reports/:id
// @desc    Get report by ID and metadata
// @access  Private (Owner or Staff/Admin)
router.get("/:id", AuthController.protect, ReportController.getReport)

// @route   GET /api/reports/:id/download
// @desc    Download report file
// @access  Private (Owner or Staff/Admin)
router.get("/:id/download", AuthController.protect, ReportController.downloadReport)

// @route   PUT /api/reports/:id
// @desc    Update report details
// @access  Private (Staff/Admin)
router.put(
  "/:id",
  AuthController.protect,
  AuthController.restrictTo("staff", "admin"),
  [
    body("summary").optional().isLength({ max: 2000 }).withMessage("Summary cannot exceed 2000 characters"),
    body("recommendations")
      .optional()
      .isLength({ max: 2000 })
      .withMessage("Recommendations cannot exceed 2000 characters"),
    body("results").optional().isArray().withMessage("Results must be an array"),
    body("isVerified").optional().isBoolean().withMessage("Verification status must be boolean"),
  ],
  ReportController.updateReport,
)

// @route   DELETE /api/reports/:id
// @desc    Delete report and file
// @access  Private (Admin only)
router.delete("/:id", AuthController.protect, AuthController.restrictTo("admin"), ReportController.deleteReport)

// @route   POST /api/reports/:id/verify
// @desc    Verify a report
// @access  Private (Staff/Admin)
router.post(
  "/:id/verify",
  AuthController.protect,
  AuthController.restrictTo("staff", "admin"),
  ReportController.verifyReport,
)

// @route   GET /api/reports/dashboard/stats
// @desc    Get report statistics for dashboard
// @access  Private (Staff/Admin)
router.get(
  "/dashboard/stats",
  AuthController.protect,
  AuthController.restrictTo("staff", "admin"),
  ReportController.getReportStats,
)

module.exports = router
