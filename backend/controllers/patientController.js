const User = require("../models/User")
const Booking = require("../models/Booking")
const Report = require("../models/Report")

// Get patient profile
const getPatientProfile = async (req, res) => {
  try {
    const { id } = req.params
    const patient = await User.findById(id).select("-password")

    if (!patient || patient.role !== "patient") {
      return res.status(404).json({ message: "Patient not found" })
    }

    res.json(patient)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Get patient bookings
const getPatientBookings = async (req, res) => {
  try {
    const { id } = req.params
    const bookings = await Booking.find({ patient: id })
      .populate("service", "name description price")
      .sort({ createdAt: -1 })

    res.json(bookings)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Get patient reports
const getPatientReports = async (req, res) => {
  try {
    const { id } = req.params
    const reports = await Report.find({ patient: id })
      .populate("booking", "date time status")
      .populate("uploadedBy", "name")
      .sort({ uploadedAt: -1 })

    res.json(reports)
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

module.exports = {
  getPatientProfile,
  getPatientBookings,
  getPatientReports,
}
