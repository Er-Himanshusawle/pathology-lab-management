const User = require("../models/User")
const Booking = require("../models/Booking")
const Report = require("../models/Report")
const Service = require("../models/Service")
const AppError = require("../utils/AppError")
const catchAsync = require("../utils/catchAsync")

exports.getDashboardStats = catchAsync(async (req, res, next) => {
  const today = new Date()
  const startOfDay = new Date(today.setHours(0, 0, 0, 0))
  const endOfDay = new Date(today.setHours(23, 59, 59, 999))
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1)

  const [
    totalPatients,
    totalStaff,
    totalBookings,
    todayBookings,
    pendingBookings,
    completedBookings,
    totalReports,
    unverifiedReports,
    monthlyRevenue,
    recentBookings,
  ] = await Promise.all([
    User.countDocuments({ role: "patient", isActive: true }),
    User.countDocuments({ role: { $in: ["staff", "admin"] }, isActive: true }),
    Booking.countDocuments(),
    Booking.countDocuments({
      appointmentDate: { $gte: startOfDay, $lte: endOfDay },
    }),
    Booking.countDocuments({ status: "pending" }),
    Booking.countDocuments({ status: "completed" }),
    Report.countDocuments(),
    Report.countDocuments({ isVerified: false }),
    Booking.aggregate([
      {
        $match: {
          createdAt: { $gte: startOfMonth },
          status: "completed",
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$totalAmount" },
        },
      },
    ]),
    Booking.find()
      .populate("patient", "name email")
      .populate("services.service", "name")
      .sort({ createdAt: -1 })
      .limit(10),
  ])

  const revenue = monthlyRevenue.length > 0 ? monthlyRevenue[0].total : 0

  res.status(200).json({
    status: "success",
    data: {
      overview: {
        totalPatients,
        totalStaff,
        totalBookings,
        todayBookings,
        pendingBookings,
        completedBookings,
        totalReports,
        unverifiedReports,
        monthlyRevenue: revenue,
      },
      recentBookings,
    },
  })
})

exports.getPatients = catchAsync(async (req, res, next) => {
  const { page = 1, limit = 10, search, status } = req.query

  const query = { role: "patient" }

  if (status) {
    query.isActive = status === "active"
  }

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { phone: { $regex: search, $options: "i" } },
    ]
  }

  const skip = (page - 1) * limit

  const patients = await User.find(query)
    .select("-password")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number.parseInt(limit))

  const total = await User.countDocuments(query)

  res.status(200).json({
    status: "success",
    results: patients.length,
    pagination: {
      page: Number.parseInt(page),
      limit: Number.parseInt(limit),
      total,
      pages: Math.ceil(total / limit),
    },
    data: {
      patients,
    },
  })
})

exports.getStaff = catchAsync(async (req, res, next) => {
  const { page = 1, limit = 10, search } = req.query

  const query = { role: { $in: ["staff", "admin"] } }

  if (search) {
    query.$or = [{ name: { $regex: search, $options: "i" } }, { email: { $regex: search, $options: "i" } }]
  }

  const skip = (page - 1) * limit

  const staff = await User.find(query)
    .select("-password")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number.parseInt(limit))

  const total = await User.countDocuments(query)

  res.status(200).json({
    status: "success",
    results: staff.length,
    pagination: {
      page: Number.parseInt(page),
      limit: Number.parseInt(limit),
      total,
      pages: Math.ceil(total / limit),
    },
    data: {
      staff,
    },
  })
})

exports.createStaff = catchAsync(async (req, res, next) => {
  const { name, email, password, role = "staff" } = req.body

  // Check if user already exists
  const existingUser = await User.findOne({ email })
  if (existingUser) {
    return next(new AppError("User with this email already exists", 400))
  }

  const staff = await User.create({
    name,
    email,
    password,
    role,
  })

  // Remove password from output
  staff.password = undefined

  res.status(201).json({
    status: "success",
    data: {
      staff,
    },
  })
})

exports.updateUser = catchAsync(async (req, res, next) => {
  // Create error if user POSTs password data
  if (req.body.password) {
    return next(new AppError("This route is not for password updates", 400))
  }

  const user = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).select("-password")

  if (!user) {
    return next(new AppError("User not found", 404))
  }

  res.status(200).json({
    status: "success",
    data: {
      user,
    },
  })
})

exports.deactivateUser = catchAsync(async (req, res, next) => {
  const user = await User.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true }).select("-password")

  if (!user) {
    return next(new AppError("User not found", 404))
  }

  res.status(200).json({
    status: "success",
    data: {
      user,
    },
  })
})

exports.getAnalytics = catchAsync(async (req, res, next) => {
  const { period = "30" } = req.query
  const days = Number.parseInt(period)
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - days)

  const [bookingTrends, revenueTrends, servicePopularity, patientGrowth] = await Promise.all([
    // Booking trends
    Booking.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate },
        },
      },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          },
          count: { $sum: 1 },
          revenue: { $sum: "$totalAmount" },
        },
      },
      { $sort: { "_id.date": 1 } },
    ]),

    // Revenue trends
    Booking.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate },
          status: "completed",
        },
      },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          },
          revenue: { $sum: "$totalAmount" },
        },
      },
      { $sort: { "_id.date": 1 } },
    ]),

    // Service popularity
    Booking.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate },
        },
      },
      { $unwind: "$services" },
      {
        $lookup: {
          from: "services",
          localField: "services.service",
          foreignField: "_id",
          as: "serviceInfo",
        },
      },
      { $unwind: "$serviceInfo" },
      {
        $group: {
          _id: "$serviceInfo.name",
          count: { $sum: "$services.quantity" },
          revenue: { $sum: { $multiply: ["$services.price", "$services.quantity"] } },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]),

    // Patient growth
    User.aggregate([
      {
        $match: {
          role: "patient",
          createdAt: { $gte: startDate },
        },
      },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { "_id.date": 1 } },
    ]),
  ])

  res.status(200).json({
    status: "success",
    data: {
      bookingTrends,
      revenueTrends,
      servicePopularity,
      patientGrowth,
    },
  })
})
