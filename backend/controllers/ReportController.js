const Report = require("../models/Report")
const Booking = require("../models/Booking")
const Service = require("../models/Service")
const AppError = require("../utils/AppError")
const catchAsync = require("../utils/catchAsync")
const multer = require("multer")
const path = require("path")
const fs = require("fs")

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(process.cwd(), "uploads", "reports")

    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true })
    }

    cb(null, uploadPath)
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now()
    const sanitizedName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, "_")
    const filename = `${timestamp}-${sanitizedName}`
    cb(null, filename)
  },
})

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["application/pdf", "image/jpeg", "image/png", "image/jpg"]

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new AppError("Only PDF, JPEG, PNG, and JPG files are allowed", 400), false)
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
})

exports.uploadMiddleware = upload.single("reportFile")

exports.createReport = catchAsync(async (req, res, next) => {
  const { booking, patient, service, summary, recommendations, results } = req.body

  if (!req.file) {
    return next(new AppError("Report file is required", 400))
  }

  // Verify booking exists and belongs to the patient
  const bookingDoc = await Booking.findOne({ _id: booking, patient })
    .populate("patient", "name email")
    .populate("services.service", "name")

  if (!bookingDoc) {
    fs.unlinkSync(req.file.path)
    return next(new AppError("Booking not found or doesn't belong to the specified patient", 404))
  }

  // Verify service exists and is part of the booking
  const serviceDoc = await Service.findById(service)
  if (!serviceDoc) {
    fs.unlinkSync(req.file.path)
    return next(new AppError("Service not found", 404))
  }

  const isServiceInBooking = bookingDoc.services.some((s) => s.service._id.toString() === service)
  if (!isServiceInBooking) {
    fs.unlinkSync(req.file.path)
    return next(new AppError("Service is not part of the specified booking", 400))
  }

  // Check if report already exists
  const existingReport = await Report.findOne({ booking, service })
  if (existingReport) {
    fs.unlinkSync(req.file.path)
    return next(new AppError("Report already exists for this booking and service", 409))
  }

  // Parse results if provided
  let parsedResults = []
  if (results) {
    try {
      parsedResults = typeof results === "string" ? JSON.parse(results) : results
    } catch (error) {
      fs.unlinkSync(req.file.path)
      return next(new AppError("Invalid results format", 400))
    }
  }

  // Create report
  const report = await Report.create({
    booking,
    patient,
    service,
    filePath: req.file.path,
    fileName: req.file.originalname,
    fileSize: req.file.size,
    mimeType: req.file.mimetype,
    results: parsedResults,
    summary,
    recommendations,
    reportedBy: req.user._id,
  })

  // Update booking status if all services have reports
  const totalServices = bookingDoc.services.length
  const completedReports = await Report.countDocuments({ booking })

  if (completedReports >= totalServices) {
    bookingDoc.status = "completed"
    await bookingDoc.save()
  }

  await report.populate([
    { path: "patient", select: "name email" },
    { path: "service", select: "name category" },
    { path: "booking", select: "bookingId appointmentDate" },
    { path: "reportedBy", select: "name email" },
  ])

  res.status(201).json({
    status: "success",
    data: {
      report,
    },
  })
})

exports.getReports = catchAsync(async (req, res, next) => {
  const { page = 1, limit = 10, patient, service, startDate, endDate, verified } = req.query

  // Build query based on user role
  const query = {}

  if (req.user.role === "patient") {
    query.patient = req.user._id
  } else if (patient) {
    query.patient = patient
  }

  // Apply filters
  if (service) query.service = service

  if (startDate || endDate) {
    query.reportDate = {}
    if (startDate) query.reportDate.$gte = new Date(startDate)
    if (endDate) query.reportDate.$lte = new Date(endDate)
  }

  if (verified !== undefined && req.user.role !== "patient") {
    query.isVerified = verified === "true"
  }

  const skip = (page - 1) * limit

  const reports = await Report.find(query)
    .populate("patient", "name email phone")
    .populate("service", "name category")
    .populate("booking", "bookingId appointmentDate")
    .populate("reportedBy", "name")
    .populate("verifiedBy", "name")
    .sort({ reportDate: -1 })
    .skip(skip)
    .limit(Number.parseInt(limit))

  const total = await Report.countDocuments(query)

  res.status(200).json({
    status: "success",
    results: reports.length,
    pagination: {
      page: Number.parseInt(page),
      limit: Number.parseInt(limit),
      total,
      pages: Math.ceil(total / limit),
    },
    data: {
      reports,
    },
  })
})

exports.getReport = catchAsync(async (req, res, next) => {
  const report = await Report.findById(req.params.id)
    .populate("patient", "name email phone")
    .populate("service", "name category")
    .populate("booking", "bookingId appointmentDate")
    .populate("reportedBy", "name email")
    .populate("verifiedBy", "name email")

  if (!report) {
    return next(new AppError("Report not found", 404))
  }

  // Check authorization
  const isOwner = report.patient._id.toString() === req.user._id.toString()
  const isStaffOrAdmin = ["staff", "admin"].includes(req.user.role)

  if (!isOwner && !isStaffOrAdmin) {
    return next(new AppError("Access denied", 403))
  }

  res.status(200).json({
    status: "success",
    data: {
      report,
    },
  })
})

exports.downloadReport = catchAsync(async (req, res, next) => {
  const report = await Report.findById(req.params.id)

  if (!report) {
    return next(new AppError("Report not found", 404))
  }

  // Check authorization
  const isOwner = report.patient.toString() === req.user._id.toString()
  const isStaffOrAdmin = ["staff", "admin"].includes(req.user.role)

  if (!isOwner && !isStaffOrAdmin) {
    return next(new AppError("Access denied", 403))
  }

  // Check if file exists
  if (!fs.existsSync(report.filePath)) {
    return next(new AppError("Report file not found on server", 404))
  }

  // Increment download count
  report.downloadCount += 1
  report.lastDownloadedAt = new Date()
  await report.save()

  // Set headers for file download
  res.setHeader("Content-Type", report.mimeType)
  res.setHeader("Content-Disposition", `attachment; filename="${report.fileName}"`)

  // Stream the file
  const fileStream = fs.createReadStream(report.filePath)
  fileStream.pipe(res)
})

exports.updateReport = catchAsync(async (req, res, next) => {
  const { summary, recommendations, results, isVerified } = req.body

  const report = await Report.findById(req.params.id)
  if (!report) {
    return next(new AppError("Report not found", 404))
  }

  // Update fields
  if (summary !== undefined) report.summary = summary
  if (recommendations !== undefined) report.recommendations = recommendations
  if (results !== undefined) report.results = results

  if (isVerified !== undefined) {
    report.isVerified = isVerified
    if (isVerified) {
      report.verifiedBy = req.user._id
    }
  }

  await report.save()

  await report.populate([
    { path: "patient", select: "name email" },
    { path: "service", select: "name category" },
    { path: "booking", select: "bookingId" },
    { path: "reportedBy", select: "name" },
    { path: "verifiedBy", select: "name" },
  ])

  res.status(200).json({
    status: "success",
    data: {
      report,
    },
  })
})

exports.deleteReport = catchAsync(async (req, res, next) => {
  const report = await Report.findById(req.params.id)
  if (!report) {
    return next(new AppError("Report not found", 404))
  }

  // Delete file from filesystem
  if (fs.existsSync(report.filePath)) {
    fs.unlinkSync(report.filePath)
  }

  // Delete report from database
  await Report.findByIdAndDelete(req.params.id)

  res.status(204).json({
    status: "success",
    data: null,
  })
})

exports.verifyReport = catchAsync(async (req, res, next) => {
  const report = await Report.findById(req.params.id)
  if (!report) {
    return next(new AppError("Report not found", 404))
  }

  if (report.isVerified) {
    return next(new AppError("Report is already verified", 400))
  }

  report.isVerified = true
  report.verifiedBy = req.user._id
  await report.save()

  await report.populate("verifiedBy", "name email")

  res.status(200).json({
    status: "success",
    data: {
      report,
    },
  })
})

exports.getReportStats = catchAsync(async (req, res, next) => {
  const today = new Date()
  const startOfDay = new Date(today.setHours(0, 0, 0, 0))
  const endOfDay = new Date(today.setHours(23, 59, 59, 999))

  const [totalReports, todayReports, verifiedReports, unverifiedReports, recentReports] = await Promise.all([
    Report.countDocuments(),
    Report.countDocuments({
      reportDate: { $gte: startOfDay, $lte: endOfDay },
    }),
    Report.countDocuments({ isVerified: true }),
    Report.countDocuments({ isVerified: false }),
    Report.find().populate("patient", "name").populate("service", "name category").sort({ reportDate: -1 }).limit(10),
  ])

  res.status(200).json({
    status: "success",
    data: {
      totalReports,
      todayReports,
      verifiedReports,
      unverifiedReports,
      recentReports,
    },
  })
})
