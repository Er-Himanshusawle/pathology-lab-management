import jwt from "jsonwebtoken"
import crypto from "crypto"

// Generate JWT token
export const generateToken = (payload, expiresIn = "7d") => {
  return jwt.sign(payload, process.env.JWT_SECRET || "your-secret-key", {
    expiresIn,
  })
}

// Verify JWT token
export const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET || "your-secret-key")
  } catch (error) {
    throw new Error("Invalid token")
  }
}

// Generate random string
export const generateRandomString = (length = 32) => {
  return crypto.randomBytes(length).toString("hex")
}

// Format date for display
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

// Format time for display
export const formatTime = (time) => {
  const [hours, minutes] = time.split(":")
  const hour = Number.parseInt(hours)
  const ampm = hour >= 12 ? "PM" : "AM"
  const displayHour = hour % 12 || 12
  return `${displayHour}:${minutes} ${ampm}`
}

// Calculate age from date of birth
export const calculateAge = (dateOfBirth) => {
  const today = new Date()
  const birthDate = new Date(dateOfBirth)
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }

  return age
}

// Sanitize filename for file uploads
export const sanitizeFilename = (filename) => {
  return filename
    .replace(/[^a-zA-Z0-9.-]/g, "_")
    .replace(/_{2,}/g, "_")
    .toLowerCase()
}

// Generate booking ID
export const generateBookingId = () => {
  const timestamp = Date.now().toString().slice(-6)
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0")
  return `BK${timestamp}${random}`
}

// Generate report ID
export const generateReportId = () => {
  const timestamp = Date.now().toString().slice(-6)
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0")
  return `RPT${timestamp}${random}`
}

// Check if time slot is available
export const isTimeSlotAvailable = (appointmentDate, appointmentTime, existingBookings) => {
  const appointmentDateTime = new Date(`${appointmentDate}T${appointmentTime}`)

  return !existingBookings.some((booking) => {
    const bookingDateTime = new Date(
      `${booking.appointmentDate.toISOString().split("T")[0]}T${booking.appointmentTime}`,
    )
    const timeDiff = Math.abs(appointmentDateTime - bookingDateTime)
    return timeDiff < 30 * 60 * 1000 // 30 minutes buffer
  })
}

// Pagination helper
export const getPaginationParams = (req) => {
  const page = Number.parseInt(req.query.page) || 1
  const limit = Number.parseInt(req.query.limit) || 10
  const skip = (page - 1) * limit

  return { page, limit, skip }
}

// Response formatter
export const formatResponse = (success, message, data = null, meta = null) => {
  const response = {
    success,
    message,
  }

  if (data !== null) {
    response.data = data
  }

  if (meta !== null) {
    response.meta = meta
  }

  return response
}

// Error response formatter
export const formatErrorResponse = (message, errors = null) => {
  const response = {
    success: false,
    message,
  }

  if (errors) {
    response.errors = errors
  }

  return response
}
