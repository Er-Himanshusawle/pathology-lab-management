const Booking = require("../models/Booking")
const Service = require("../models/Service")
const User = require("../models/User")
const AppError = require("../utils/AppError")
const catchAsync = require("../utils/catchAsync")

exports.createBooking = catchAsync(async (req, res, next) => {
  const { services, appointmentDate, appointmentTime, notes } = req.body

  // Validate services exist
  const serviceIds = services.map((s) => s.serviceId)
  const validServices = await Service.find({ _id: { $in: serviceIds }, isActive: true })

  if (validServices.length !== serviceIds.length) {
    return next(new AppError("One or more selected services are not available", 400))
  }

  // Check for time slot conflicts
  const existingBooking = await Booking.findOne({
    appointmentDate: new Date(appointmentDate),
    appointmentTime,
    status: { $in: ["pending", "confirmed", "in-progress"] },
  })

  if (existingBooking) {
    return next(new AppError("This time slot is already booked", 400))
  }

  // Calculate total amount
  const totalAmount = validServices.reduce((sum, service) => {
    const bookingService = services.find((s) => s.serviceId.toString() === service._id.toString())
    return sum + service.price * (bookingService.quantity || 1)
  }, 0)

  // Create booking
  const booking = await Booking.create({
    patient: req.user._id,
    services: services.map((s) => ({
      service: s.serviceId,
      quantity: s.quantity || 1,
      price: validServices.find((vs) => vs._id.toString() === s.serviceId.toString()).price,
    })),
    appointmentDate: new Date(appointmentDate),
    appointmentTime,
    totalAmount,
    notes,
    status: "pending",
  })

  await booking.populate([
    { path: "patient", select: "name email phone" },
    { path: "services.service", select: "name category price" },
  ])

  res.status(201).json({
    status: "success",
    data: {
      booking,
    },
  })
})

exports.getBookings = catchAsync(async (req, res, next) => {
  const filter = {}

  // Role-based filtering
  if (req.user.role === "patient") {
    filter.patient = req.user._id
  }

  // Query parameters
  const { status, date, page = 1, limit = 10 } = req.query

  if (status) filter.status = status
  if (date) {
    const queryDate = new Date(date)
    filter.appointmentDate = {
      $gte: new Date(queryDate.setHours(0, 0, 0, 0)),
      $lt: new Date(queryDate.setHours(23, 59, 59, 999)),
    }
  }

  const skip = (page - 1) * limit

  const bookings = await Booking.find(filter)
    .populate([
      { path: "patient", select: "name email phone" },
      { path: "services.service", select: "name category price" },
      { path: "assignedStaff", select: "name email" },
    ])
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number.parseInt(limit))

  const total = await Booking.countDocuments(filter)

  res.status(200).json({
    status: "success",
    results: bookings.length,
    pagination: {
      page: Number.parseInt(page),
      limit: Number.parseInt(limit),
      total,
      pages: Math.ceil(total / limit),
    },
    data: {
      bookings,
    },
  })
})

exports.getBooking = catchAsync(async (req, res, next) => {
  const filter = { _id: req.params.id }

  // Role-based access control
  if (req.user.role === "patient") {
    filter.patient = req.user._id
  }

  const booking = await Booking.findOne(filter).populate([
    { path: "patient", select: "name email phone address" },
    { path: "services.service", select: "name category price description" },
    { path: "assignedStaff", select: "name email" },
  ])

  if (!booking) {
    return next(new AppError("No booking found with that ID", 404))
  }

  res.status(200).json({
    status: "success",
    data: {
      booking,
    },
  })
})

exports.updateBooking = catchAsync(async (req, res, next) => {
  const { status, appointmentDate, appointmentTime, notes, assignedStaff } = req.body

  const filter = { _id: req.params.id }

  // Patients can only cancel their own bookings
  if (req.user.role === "patient") {
    filter.patient = req.user._id
    if (status && status !== "cancelled") {
      return next(new AppError("Patients can only cancel bookings", 403))
    }
  }

  const booking = await Booking.findOne(filter)
  if (!booking) {
    return next(new AppError("No booking found with that ID", 404))
  }

  // Check if booking can be modified
  if (booking.status === "completed" || booking.status === "cancelled") {
    return next(new AppError("Cannot modify completed or cancelled bookings", 400))
  }

  // Update fields
  const updateData = {}
  if (status) updateData.status = status
  if (appointmentDate) updateData.appointmentDate = new Date(appointmentDate)
  if (appointmentTime) updateData.appointmentTime = appointmentTime
  if (notes) updateData.notes = notes
  if (assignedStaff && req.user.role !== "patient") updateData.assignedStaff = assignedStaff

  const updatedBooking = await Booking.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
    runValidators: true,
  }).populate([
    { path: "patient", select: "name email phone" },
    { path: "services.service", select: "name category price" },
    { path: "assignedStaff", select: "name email" },
  ])

  res.status(200).json({
    status: "success",
    data: {
      booking: updatedBooking,
    },
  })
})

exports.deleteBooking = catchAsync(async (req, res, next) => {
  const filter = { _id: req.params.id }

  if (req.user.role === "patient") {
    filter.patient = req.user._id
  }

  const booking = await Booking.findOne(filter)
  if (!booking) {
    return next(new AppError("No booking found with that ID", 404))
  }

  // Check if booking can be cancelled
  if (booking.status === "completed") {
    return next(new AppError("Cannot cancel completed bookings", 400))
  }

  await Booking.findByIdAndUpdate(req.params.id, { status: "cancelled" })

  res.status(204).json({
    status: "success",
    data: null,
  })
})

exports.getAvailableSlots = catchAsync(async (req, res, next) => {
  const { date } = req.params
  const queryDate = new Date(date)

  // Get all booked slots for the date
  const bookedSlots = await Booking.find({
    appointmentDate: {
      $gte: new Date(queryDate.setHours(0, 0, 0, 0)),
      $lt: new Date(queryDate.setHours(23, 59, 59, 999)),
    },
    status: { $in: ["pending", "confirmed", "in-progress"] },
  }).select("appointmentTime")

  // Define available time slots (9 AM to 5 PM)
  const allSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
  ]

  const bookedTimes = bookedSlots.map((booking) => booking.appointmentTime)
  const availableSlots = allSlots.filter((slot) => !bookedTimes.includes(slot))

  res.status(200).json({
    status: "success",
    data: {
      date,
      availableSlots,
      bookedSlots: bookedTimes,
    },
  })
})

exports.getBookingStats = catchAsync(async (req, res, next) => {
  const matchStage = {}

  if (req.user.role === "patient") {
    matchStage.patient = req.user._id
  }

  const stats = await Booking.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 },
        totalAmount: { $sum: "$totalAmount" },
      },
    },
  ])

  const totalBookings = await Booking.countDocuments(matchStage)
  const recentBookings = await Booking.find(matchStage)
    .populate([
      { path: "patient", select: "name" },
      { path: "services.service", select: "name" },
    ])
    .sort({ createdAt: -1 })
    .limit(5)

  res.status(200).json({
    status: "success",
    data: {
      totalBookings,
      statusBreakdown: stats,
      recentBookings,
    },
  })
})
