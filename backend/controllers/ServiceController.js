const Service = require("../models/Service")
const AppError = require("../utils/AppError")
const catchAsync = require("../utils/catchAsync")

exports.createService = catchAsync(async (req, res, next) => {
  const service = await Service.create(req.body)

  res.status(201).json({
    status: "success",
    data: {
      service,
    },
  })
})

exports.getServices = catchAsync(async (req, res, next) => {
  const { page = 1, limit = 10, category, search, includeInactive } = req.query

  // Build query
  const query = {}

  // Only show active services unless specifically requested otherwise
  if (includeInactive !== "true" || req.user.role === "patient") {
    query.isActive = true
  }

  if (category) {
    query.category = category
  }

  if (search) {
    query.$or = [{ name: { $regex: search, $options: "i" } }, { description: { $regex: search, $options: "i" } }]
  }

  const skip = (page - 1) * limit

  const services = await Service.find(query).sort({ category: 1, name: 1 }).skip(skip).limit(Number.parseInt(limit))

  const total = await Service.countDocuments(query)

  res.status(200).json({
    status: "success",
    results: services.length,
    pagination: {
      page: Number.parseInt(page),
      limit: Number.parseInt(limit),
      total,
      pages: Math.ceil(total / limit),
    },
    data: {
      services,
    },
  })
})

exports.getService = catchAsync(async (req, res, next) => {
  const service = await Service.findById(req.params.id)

  if (!service) {
    return next(new AppError("Service not found", 404))
  }

  // Patients can only see active services
  if (req.user.role === "patient" && !service.isActive) {
    return next(new AppError("Service not found", 404))
  }

  res.status(200).json({
    status: "success",
    data: {
      service,
    },
  })
})

exports.updateService = catchAsync(async (req, res, next) => {
  const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })

  if (!service) {
    return next(new AppError("Service not found", 404))
  }

  res.status(200).json({
    status: "success",
    data: {
      service,
    },
  })
})

exports.deleteService = catchAsync(async (req, res, next) => {
  const service = await Service.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true })

  if (!service) {
    return next(new AppError("Service not found", 404))
  }

  res.status(204).json({
    status: "success",
    data: null,
  })
})

exports.getServicesByCategory = catchAsync(async (req, res, next) => {
  const { category } = req.params

  const services = await Service.find({
    category,
    isActive: true,
  }).sort({ name: 1 })

  res.status(200).json({
    status: "success",
    results: services.length,
    data: {
      services,
    },
  })
})

exports.getServiceCategories = catchAsync(async (req, res, next) => {
  const categories = await Service.distinct("category", { isActive: true })

  res.status(200).json({
    status: "success",
    data: {
      categories,
    },
  })
})
