import multer from "multer"
import path from "path"
import fs from "fs"
import { sanitizeFilename } from "../utils/helpers.js"

// Create upload directories if they don't exist
const createUploadDirs = () => {
  const dirs = [
    path.join(process.cwd(), "uploads"),
    path.join(process.cwd(), "uploads", "reports"),
    path.join(process.cwd(), "uploads", "temp"),
  ]

  dirs.forEach((dir) => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }
  })
}

// Initialize upload directories
createUploadDirs()

// Storage configuration for reports
const reportStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(process.cwd(), "uploads", "reports")
    cb(null, uploadPath)
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now()
    const sanitizedName = sanitizeFilename(file.originalname)
    const filename = `${timestamp}-${sanitizedName}`
    cb(null, filename)
  },
})

// File filter for reports (PDF and images only)
const reportFileFilter = (req, file, cb) => {
  const allowedTypes = ["application/pdf", "image/jpeg", "image/png", "image/jpg"]

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error("Only PDF, JPEG, PNG, and JPG files are allowed"), false)
  }
}

// Multer configuration for reports
export const uploadReport = multer({
  storage: reportStorage,
  fileFilter: reportFileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
    files: 1, // Single file upload
  },
})

// Generic file upload configuration
const genericStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(process.cwd(), "uploads", "temp")
    cb(null, uploadPath)
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now()
    const sanitizedName = sanitizeFilename(file.originalname)
    const filename = `${timestamp}-${sanitizedName}`
    cb(null, filename)
  },
})

export const uploadGeneric = multer({
  storage: genericStorage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit for generic uploads
  },
})

// Error handling middleware for multer
export const handleUploadError = (error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "File too large. Maximum size allowed is 10MB.",
      })
    }
    if (error.code === "LIMIT_FILE_COUNT") {
      return res.status(400).json({
        success: false,
        message: "Too many files. Only one file is allowed.",
      })
    }
    if (error.code === "LIMIT_UNEXPECTED_FILE") {
      return res.status(400).json({
        success: false,
        message: "Unexpected file field.",
      })
    }
  }

  if (error.message === "Only PDF, JPEG, PNG, and JPG files are allowed") {
    return res.status(400).json({
      success: false,
      message: error.message,
    })
  }

  next(error)
}

// Clean up temporary files
export const cleanupTempFiles = (req, res, next) => {
  const originalSend = res.send

  res.send = function (data) {
    // Clean up uploaded files if request failed
    if (req.file && res.statusCode >= 400) {
      try {
        fs.unlinkSync(req.file.path)
      } catch (error) {
        console.error("Error cleaning up file:", error)
      }
    }

    if (req.files && res.statusCode >= 400) {
      req.files.forEach((file) => {
        try {
          fs.unlinkSync(file.path)
        } catch (error) {
          console.error("Error cleaning up file:", error)
        }
      })
    }

    originalSend.call(this, data)
  }

  next()
}
