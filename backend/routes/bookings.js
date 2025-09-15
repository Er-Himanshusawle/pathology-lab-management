const express = require("express")
const { body } = require("express-validator")
const BookingController = require("../controllers/BookingController")
const AuthController = require("../controllers/AuthController")

const router = express.Router()

// @route   POST /api/bookings
// @desc    Create new test booking
// @access  Private (Patient)
router.post(
  "/",
  AuthController.protect,
  [
    body("services")
      .isArray({ min: 1 })
      .withMessage("At least one service must be selected")
      .custom((services) => {
        for (const service of services) {
          if (!service.serviceId) {
            throw new Error("Each service must have service ID")
          }
        }
        return true
      }),
    body("appointmentDate")
      .isISO8601()
      .withMessage("Appointment date must be a valid date")
      .custom((value) => {
        const appointmentDate = new Date(value)
        const today = new Date()
        today.setHours(0, 0, 0, 0)

        if (appointmentDate < today) {
          throw new Error("Appointment date cannot be in the past")
        }
        return true
      }),
    body("appointmentTime")
      .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
      .withMessage("Appointment time must be in HH:MM format"),
  ],
  BookingController.createBooking,
)

// @route   GET /api/bookings
// @desc    Get all bookings (Admin/Staff) or user's bookings (Patient)
// @access  Private
router.get("/", AuthController.protect, BookingController.getBookings)

// @route   GET /api/bookings/:id
// @desc    Get booking by ID
// @access  Private (Owner or Staff/Admin)
router.get("/:id", AuthController.protect, BookingController.getBooking)

// @route   PUT /api/bookings/:id
// @desc    Update booking status and details
// @access  Private (Staff/Admin for status updates, Patient for limited updates)
router.put(
  "/:id",
  AuthController.protect,
  [
    body("status")
      .optional()
      .isIn(["pending", "confirmed", "in-progress", "completed", "cancelled", "rejected"])
      .withMessage("Invalid status"),
    body("appointmentDate").optional().isISO8601().withMessage("Invalid appointment date"),
    body("appointmentTime")
      .optional()
      .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
      .withMessage("Appointment time must be in HH:MM format"),
  ],
  BookingController.updateBooking,
)

// @route   DELETE /api/bookings/:id
// @desc    Cancel/Delete booking
// @access  Private (Owner or Staff/Admin)
router.delete("/:id", AuthController.protect, BookingController.deleteBooking)

// @route   GET /api/bookings/available-slots/:date
// @desc    Get available time slots for a specific date
// @access  Public
router.get("/available-slots/:date", BookingController.getAvailableSlots)

// @route   GET /api/bookings/dashboard/stats
// @desc    Get booking statistics for dashboard
// @access  Private (Staff/Admin)
router.get(
  "/dashboard/stats",
  AuthController.protect,
  AuthController.restrictTo("staff", "admin"),
  BookingController.getBookingStats,
)

module.exports = router
