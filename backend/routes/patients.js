import express from "express"
import { body, validationResult } from "express-validator"
import User from "../models/User.js"
import Booking from "../models/Booking.js"
import Report from "../models/Report.js"
import jwt from "jsonwebtoken"
import { authenticateToken, authorizeOwnerOrStaff } from "../middleware/auth.js"
import { getPaginationParams, formatResponse, formatErrorResponse } from "../utils/helpers.js"

const router = express.Router()

// @route   POST /api/patients/signup
// @desc    Patient signup (alternative to auth/signup)
// @access  Public
router.post(
  "/signup",
  [
    body("name").trim().isLength({ min: 2, max: 100 }).withMessage("Name must be between 2 and 100 characters"),
    body("email").isEmail().normalizeEmail().withMessage("Please enter a valid email"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
    body("phone").optional().isMobilePhone("en-IN").withMessage("Please enter a valid Indian phone number"),
    body("dateOfBirth").optional().isISO8601().withMessage("Please enter a valid date of birth"),
    body("gender").optional().isIn(["male", "female", "other"]).withMessage("Invalid gender"),
  ],
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json(formatErrorResponse("Validation failed", errors.array()))
      }

      const { name, email, password, phone, dateOfBirth, gender, address, emergencyContact } = req.body

      // Check if user already exists
      const existingUser = await User.findOne({ email })
      if (existingUser) {
        return res.status(409).json(formatErrorResponse("User already exists with this email"))
      }

      // Create new patient
      const patient = new User({
        name,
        email,
        password,
        phone,
        role: "patient",
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
        gender,
        address,
        emergencyContact,
      })

      await patient.save()

      res.status(201).json(
        formatResponse(true, "Patient registered successfully", {
          id: patient._id,
          name: patient.name,
          email: patient.email,
          phone: patient.phone,
        }),
      )
    } catch (error) {
      console.error("Patient signup error:", error)
      res.status(500).json(formatErrorResponse("Server error during registration"))
    }
  },
)

// @route   POST /api/patients/login
// @desc    Patient login (alternative to auth/login)
// @access  Public
router.post(
  "/login",
  [
    body("email").isEmail().normalizeEmail().withMessage("Please enter a valid email"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json(formatErrorResponse("Validation failed", errors.array()))
      }

      const { email, password } = req.body

      // Find patient by email
      const patient = await User.findOne({ email, role: "patient" })
      if (!patient) {
        return res.status(401).json(formatErrorResponse("Invalid credentials"))
      }

      // Check if patient is active
      if (!patient.isActive) {
        return res.status(401).json(formatErrorResponse("Account is deactivated. Please contact support."))
      }

      // Verify password
      const isPasswordValid = await patient.comparePassword(password)
      if (!isPasswordValid) {
        return res.status(401).json(formatErrorResponse("Invalid credentials"))
      }

      // Generate token
      const token = jwt.sign({ userId: patient._id }, process.env.JWT_SECRET || "your-secret-key", {
        expiresIn: process.env.JWT_EXPIRE || "7d",
      })

      // Update last login
      await patient.updateLastLogin()

      res.json(
        formatResponse(true, "Login successful", {
          token,
          patient: {
            id: patient._id,
            name: patient.name,
            email: patient.email,
            phone: patient.phone,
            lastLogin: patient.lastLogin,
          },
        }),
      )
    } catch (error) {
      console.error("Patient login error:", error)
      res.status(500).json(formatErrorResponse("Server error during login"))
    }
  },
)

// @route   GET /api/patients/:id
// @desc    Get patient profile
// @access  Private (Patient or Staff/Admin)
router.get("/:id", authenticateToken, authorizeOwnerOrStaff, async (req, res) => {
  try {
    const patient = await User.findById(req.params.id).select("-password")

    if (!patient || patient.role !== "patient") {
      return res.status(404).json(formatErrorResponse("Patient not found"))
    }

    res.json(
      formatResponse(true, "Patient profile retrieved successfully", {
        patient: {
          id: patient._id,
          name: patient.name,
          email: patient.email,
          phone: patient.phone,
          dateOfBirth: patient.dateOfBirth,
          gender: patient.gender,
          address: patient.address,
          emergencyContact: patient.emergencyContact,
          medicalHistory: patient.medicalHistory,
          isActive: patient.isActive,
          lastLogin: patient.lastLogin,
          createdAt: patient.createdAt,
        },
      }),
    )
  } catch (error) {
    console.error("Get patient profile error:", error)
    res.status(500).json(formatErrorResponse("Server error"))
  }
})

// @route   PUT /api/patients/:id
// @desc    Update patient profile
// @access  Private (Patient or Staff/Admin)
router.put(
  "/:id",
  authenticateToken,
  authorizeOwnerOrStaff,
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
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json(formatErrorResponse("Validation failed", errors.array()))
      }

      const { name, phone, dateOfBirth, gender, address, emergencyContact, medicalHistory } = req.body

      const updateData = {}
      if (name) updateData.name = name
      if (phone) updateData.phone = phone
      if (dateOfBirth) updateData.dateOfBirth = new Date(dateOfBirth)
      if (gender) updateData.gender = gender
      if (address) updateData.address = address
      if (emergencyContact) updateData.emergencyContact = emergencyContact
      if (medicalHistory) updateData.medicalHistory = medicalHistory

      const patient = await User.findOneAndUpdate({ _id: req.params.id, role: "patient" }, updateData, {
        new: true,
        runValidators: true,
      }).select("-password")

      if (!patient) {
        return res.status(404).json(formatErrorResponse("Patient not found"))
      }

      res.json(formatResponse(true, "Patient profile updated successfully", { patient }))
    } catch (error) {
      console.error("Update patient profile error:", error)
      res.status(500).json(formatErrorResponse("Server error during profile update"))
    }
  },
)

// @route   GET /api/patients/:id/bookings
// @desc    Get all bookings for a patient
// @access  Private (Patient or Staff/Admin)
router.get("/:id/bookings", authenticateToken, authorizeOwnerOrStaff, async (req, res) => {
  try {
    const { page, limit, skip } = getPaginationParams(req)
    const { status, startDate, endDate } = req.query

    // Build query
    const query = { patient: req.params.id }

    if (status) {
      query.status = status
    }

    if (startDate || endDate) {
      query.appointmentDate = {}
      if (startDate) query.appointmentDate.$gte = new Date(startDate)
      if (endDate) query.appointmentDate.$lte = new Date(endDate)
    }

    // Get bookings with pagination
    const bookings = await Booking.find(query)
      .populate("services.service", "name category price")
      .populate("patient", "name email phone")
      .populate("assignedTo", "name email")
      .sort({ appointmentDate: -1, appointmentTime: -1 })
      .skip(skip)
      .limit(limit)

    const totalBookings = await Booking.countDocuments(query)
    const totalPages = Math.ceil(totalBookings / limit)

    res.json(
      formatResponse(
        true,
        "Patient bookings retrieved successfully",
        { bookings },
        {
          pagination: {
            currentPage: page,
            totalPages,
            totalBookings,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1,
          },
        },
      ),
    )
  } catch (error) {
    console.error("Get patient bookings error:", error)
    res.status(500).json(formatErrorResponse("Server error"))
  }
})

// @route   GET /api/patients/:id/reports
// @desc    Get all reports for a patient
// @access  Private (Patient or Staff/Admin)
router.get("/:id/reports", authenticateToken, authorizeOwnerOrStaff, async (req, res) => {
  try {
    const { page, limit, skip } = getPaginationParams(req)
    const { startDate, endDate, service } = req.query

    // Build query
    const query = { patient: req.params.id }

    if (startDate || endDate) {
      query.reportDate = {}
      if (startDate) query.reportDate.$gte = new Date(startDate)
      if (endDate) query.reportDate.$lte = new Date(endDate)
    }

    if (service) {
      query.service = service
    }

    // Get reports with pagination
    const reports = await Report.find(query)
      .populate("service", "name category")
      .populate("booking", "bookingId appointmentDate")
      .populate("reportedBy", "name")
      .populate("verifiedBy", "name")
      .sort({ reportDate: -1 })
      .skip(skip)
      .limit(limit)

    const totalReports = await Report.countDocuments(query)
    const totalPages = Math.ceil(totalReports / limit)

    res.json(
      formatResponse(
        true,
        "Patient reports retrieved successfully",
        { reports },
        {
          pagination: {
            currentPage: page,
            totalPages,
            totalReports,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1,
          },
        },
      ),
    )
  } catch (error) {
    console.error("Get patient reports error:", error)
    res.status(500).json(formatErrorResponse("Server error"))
  }
})

// @route   GET /api/patients/:id/dashboard
// @desc    Get patient dashboard data
// @access  Private (Patient or Staff/Admin)
router.get("/:id/dashboard", authenticateToken, authorizeOwnerOrStaff, async (req, res) => {
  try {
    const patientId = req.params.id

    // Get dashboard statistics
    const [totalBookings, pendingBookings, completedBookings, totalReports, recentBookings, recentReports] =
      await Promise.all([
        Booking.countDocuments({ patient: patientId }),
        Booking.countDocuments({ patient: patientId, status: "pending" }),
        Booking.countDocuments({ patient: patientId, status: "completed" }),
        Report.countDocuments({ patient: patientId }),
        Booking.find({ patient: patientId })
          .populate("services.service", "name category")
          .sort({ createdAt: -1 })
          .limit(5),
        Report.find({ patient: patientId })
          .populate("service", "name category")
          .populate("booking", "bookingId")
          .sort({ reportDate: -1 })
          .limit(5),
      ])

    const dashboardData = {
      statistics: {
        totalBookings,
        pendingBookings,
        completedBookings,
        totalReports,
      },
      recentBookings,
      recentReports,
    }

    res.json(formatResponse(true, "Patient dashboard data retrieved successfully", dashboardData))
  } catch (error) {
    console.error("Get patient dashboard error:", error)
    res.status(500).json(formatErrorResponse("Server error"))
  }
})

// @route   POST /api/patients/:id/medical-history
// @desc    Add medical history entry
// @access  Private (Patient or Staff/Admin)
router.post(
  "/:id/medical-history",
  authenticateToken,
  authorizeOwnerOrStaff,
  [
    body("condition")
      .trim()
      .isLength({ min: 1, max: 200 })
      .withMessage("Condition is required and must be less than 200 characters"),
    body("diagnosedDate").optional().isISO8601().withMessage("Please enter a valid diagnosed date"),
    body("notes").optional().isLength({ max: 1000 }).withMessage("Notes cannot exceed 1000 characters"),
  ],
  async (req, res) => {
    try {
      // Check for validation errors
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json(formatErrorResponse("Validation failed", errors.array()))
      }

      const { condition, diagnosedDate, notes } = req.body

      const patient = await User.findOne({ _id: req.params.id, role: "patient" })
      if (!patient) {
        return res.status(404).json(formatErrorResponse("Patient not found"))
      }

      const medicalHistoryEntry = {
        condition,
        diagnosedDate: diagnosedDate ? new Date(diagnosedDate) : undefined,
        notes,
      }

      patient.medicalHistory.push(medicalHistoryEntry)
      await patient.save()

      res.status(201).json(formatResponse(true, "Medical history entry added successfully", { medicalHistoryEntry }))
    } catch (error) {
      console.error("Add medical history error:", error)
      res.status(500).json(formatErrorResponse("Server error"))
    }
  },
)

// @route   DELETE /api/patients/:id/medical-history/:historyId
// @desc    Remove medical history entry
// @access  Private (Patient or Staff/Admin)
router.delete("/:id/medical-history/:historyId", authenticateToken, authorizeOwnerOrStaff, async (req, res) => {
  try {
    const patient = await User.findOne({ _id: req.params.id, role: "patient" })
    if (!patient) {
      return res.status(404).json(formatErrorResponse("Patient not found"))
    }

    const historyEntry = patient.medicalHistory.id(req.params.historyId)
    if (!historyEntry) {
      return res.status(404).json(formatErrorResponse("Medical history entry not found"))
    }

    historyEntry.remove()
    await patient.save()

    res.json(formatResponse(true, "Medical history entry removed successfully"))
  } catch (error) {
    console.error("Remove medical history error:", error)
    res.status(500).json(formatErrorResponse("Server error"))
  }
})

export default router
