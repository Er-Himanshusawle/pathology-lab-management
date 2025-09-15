import { body } from "express-validator"

// Common validation rules
export const validateEmail = body("email").isEmail().normalizeEmail().withMessage("Please enter a valid email address")

export const validatePassword = body("password")
  .isLength({ min: 6 })
  .withMessage("Password must be at least 6 characters long")
  .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
  .withMessage("Password must contain at least one uppercase letter, one lowercase letter, and one number")

export const validateName = body("name")
  .trim()
  .isLength({ min: 2, max: 100 })
  .withMessage("Name must be between 2 and 100 characters")
  .matches(/^[a-zA-Z\s]+$/)
  .withMessage("Name can only contain letters and spaces")

export const validatePhone = body("phone")
  .isMobilePhone("en-IN")
  .withMessage("Please enter a valid Indian phone number")

export const validateRole = body("role")
  .isIn(["patient", "staff", "admin"])
  .withMessage("Role must be patient, staff, or admin")

export const validateDate = (field) => body(field).optional().isISO8601().withMessage(`${field} must be a valid date`)

export const validateObjectId = (field) => body(field).isMongoId().withMessage(`${field} must be a valid ID`)

// Booking validation rules
export const validateBookingDate = body("appointmentDate")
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
  })

export const validateBookingTime = body("appointmentTime")
  .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
  .withMessage("Appointment time must be in HH:MM format")

export const validateServices = body("services")
  .isArray({ min: 1 })
  .withMessage("At least one service must be selected")
  .custom((services) => {
    for (const service of services) {
      if (!service.service || !service.price) {
        throw new Error("Each service must have service ID and price")
      }
    }
    return true
  })

// Report validation rules
export const validateReportFile = (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({ message: "Report file is required" })
  }

  const allowedTypes = ["application/pdf", "image/jpeg", "image/png", "image/jpg"]
  if (!allowedTypes.includes(req.file.mimetype)) {
    return res.status(400).json({
      message: "Only PDF, JPEG, PNG, and JPG files are allowed",
    })
  }

  const maxSize = 10 * 1024 * 1024 // 10MB
  if (req.file.size > maxSize) {
    return res.status(400).json({
      message: "File size cannot exceed 10MB",
    })
  }

  next()
}
