import mongoose from "mongoose"
import bcrypt from "bcryptjs"
import User from "../models/User.js"
import Service from "../models/Service.js"
import Booking from "../models/Booking.js"
import Report from "../models/Report.js"
import dotenv from "dotenv"

dotenv.config()

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/pathology-lab")
    console.log("MongoDB connected for seeding")
  } catch (error) {
    console.error("Database connection error:", error)
    process.exit(1)
  }
}

// Sample data
const sampleUsers = [
  {
    name: "Admin User",
    email: "admin@pathlabpro.com",
    password: "admin123",
    role: "admin",
    phone: "9876543210",
    isActive: true,
  },
  {
    name: "Dr. Sarah Johnson",
    email: "sarah@pathlabpro.com",
    password: "staff123",
    role: "staff",
    phone: "9876543211",
    isActive: true,
  },
  {
    name: "John Doe",
    email: "john.doe@email.com",
    password: "patient123",
    role: "patient",
    phone: "9876543212",
    dateOfBirth: new Date("1990-05-15"),
    gender: "male",
    address: {
      street: "123 Main Street",
      city: "Mumbai",
      state: "Maharashtra",
      zipCode: "400001",
      country: "India",
    },
    isActive: true,
  },
  {
    name: "Jane Smith",
    email: "jane.smith@email.com",
    password: "patient123",
    role: "patient",
    phone: "9876543213",
    dateOfBirth: new Date("1985-08-22"),
    gender: "female",
    address: {
      street: "456 Oak Avenue",
      city: "Delhi",
      state: "Delhi",
      zipCode: "110001",
      country: "India",
    },
    isActive: true,
  },
]

const sampleServices = [
  {
    name: "Complete Blood Count (CBC)",
    code: "CBC001",
    category: "Blood Test",
    description: "Comprehensive blood analysis including RBC, WBC, platelets, and hemoglobin levels",
    price: 500,
    reportTime: "4-6 hours",
    preparationInstructions: "No special preparation required",
    sampleType: "Blood",
    normalRange: "Varies by parameter",
    homeCollection: true,
    fastingRequired: false,
  },
  {
    name: "Lipid Profile",
    code: "LIP001",
    category: "Blood Test",
    description: "Cholesterol and triglyceride levels assessment",
    price: 800,
    reportTime: "6-8 hours",
    preparationInstructions: "12-hour fasting required",
    sampleType: "Blood",
    normalRange: "Total Cholesterol < 200 mg/dL",
    homeCollection: true,
    fastingRequired: true,
  },
  {
    name: "Chest X-Ray",
    code: "XRY001",
    category: "X-Ray",
    description: "Digital chest X-ray for lung and heart examination",
    price: 1200,
    reportTime: "2-4 hours",
    preparationInstructions: "Remove all metal objects",
    sampleType: "N/A",
    normalRange: "Normal lung fields",
    homeCollection: false,
    fastingRequired: false,
  },
  {
    name: "Abdominal Ultrasound",
    code: "USG001",
    category: "Ultrasound",
    description: "Ultrasound examination of abdominal organs",
    price: 2000,
    reportTime: "1-2 hours",
    preparationInstructions: "6-hour fasting required, drink water 1 hour before",
    sampleType: "N/A",
    normalRange: "Normal organ structure and size",
    homeCollection: false,
    fastingRequired: true,
  },
  {
    name: "Brain MRI",
    code: "MRI001",
    category: "MRI",
    description: "Magnetic resonance imaging of the brain",
    price: 8000,
    reportTime: "24-48 hours",
    preparationInstructions: "Remove all metal objects, inform about implants",
    sampleType: "N/A",
    normalRange: "Normal brain structure",
    homeCollection: false,
    fastingRequired: false,
  },
]

// Seed function
const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({})
    await Service.deleteMany({})
    await Booking.deleteMany({})
    await Report.deleteMany({})

    console.log("Existing data cleared")

    // Create users
    const users = []
    for (const userData of sampleUsers) {
      const hashedPassword = await bcrypt.hash(userData.password, 12)
      const user = new User({
        ...userData,
        password: hashedPassword,
      })
      await user.save()
      users.push(user)
      console.log(`Created user: ${user.name} (${user.role})`)
    }

    // Create services
    const adminUser = users.find((u) => u.role === "admin")
    const services = []
    for (const serviceData of sampleServices) {
      const service = new Service({
        ...serviceData,
        createdBy: adminUser._id,
      })
      await service.save()
      services.push(service)
      console.log(`Created service: ${service.name}`)
    }

    // Create sample bookings
    const patients = users.filter((u) => u.role === "patient")
    const staff = users.find((u) => u.role === "staff")

    for (let i = 0; i < 5; i++) {
      const patient = patients[Math.floor(Math.random() * patients.length)]
      const selectedServices = services.slice(0, Math.floor(Math.random() * 3) + 1)

      const booking = new Booking({
        patient: patient._id,
        services: selectedServices.map((s) => ({
          service: s._id,
          price: s.price,
        })),
        appointmentDate: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000), // Next 7 days
        appointmentTime: `${Math.floor(Math.random() * 8) + 9}:${Math.random() > 0.5 ? "00" : "30"}`,
        totalAmount: selectedServices.reduce((sum, s) => sum + s.price, 0),
        status: ["pending", "confirmed", "completed"][Math.floor(Math.random() * 3)],
        assignedTo: staff._id,
      })

      await booking.save()
      console.log(`Created booking: ${booking.bookingId}`)
    }

    console.log("Sample data seeded successfully!")
  } catch (error) {
    console.error("Seeding error:", error)
  } finally {
    mongoose.connection.close()
  }
}

// Run seeding
const runSeed = async () => {
  await connectDB()
  await seedData()
}

runSeed()
