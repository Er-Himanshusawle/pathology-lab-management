export interface User {
  id: string
  email: string
  name: string
  phone: string
  role: "patient" | "admin"
  createdAt: string
}

export interface TestType {
  id: string
  name: string
  category: string
  price: number
  description: string
  preparationInstructions: string
  reportTime: string // e.g., "24 hours", "2-3 days"
}

export interface Booking {
  id: string
  patientId: string
  testIds: string[]
  appointmentDate: string
  appointmentTime: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  totalAmount: number
  createdAt: string
  notes?: string
}

export interface Report {
  id: string
  bookingId: string
  patientId: string
  testId: string
  reportUrl: string // PDF URL
  uploadedAt: string
  uploadedBy: string // admin user id
}

// Dummy data
export const users: User[] = [
  {
    id: "1",
    email: "john.doe@email.com",
    name: "John Doe",
    phone: "+91 9876543210",
    role: "patient",
    createdAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "2",
    email: "admin@pathlab.com",
    name: "Dr. Sarah Wilson",
    phone: "+91 9876543211",
    role: "admin",
    createdAt: "2024-01-01T10:00:00Z",
  },
  {
    id: "3",
    email: "jane.smith@email.com",
    name: "Jane Smith",
    phone: "+91 9876543212",
    role: "patient",
    createdAt: "2024-02-10T10:00:00Z",
  },
]

export const testTypes: TestType[] = [
  {
    id: "1",
    name: "Complete Blood Count (CBC)",
    category: "Blood Test",
    price: 500,
    description: "Comprehensive blood analysis including RBC, WBC, platelets, and hemoglobin levels.",
    preparationInstructions: "No special preparation required. Can be done at any time.",
    reportTime: "24 hours",
  },
  {
    id: "2",
    name: "Lipid Profile",
    category: "Blood Test",
    price: 800,
    description: "Cholesterol and triglyceride levels assessment for cardiovascular health.",
    preparationInstructions: "12-hour fasting required before the test.",
    reportTime: "24 hours",
  },
  {
    id: "3",
    name: "Chest X-Ray",
    category: "X-Ray",
    price: 600,
    description: "Imaging of chest area to detect lung and heart conditions.",
    preparationInstructions: "Remove all metal objects and jewelry from chest area.",
    reportTime: "2-3 hours",
  },
  {
    id: "4",
    name: "Abdominal Ultrasound",
    category: "Ultrasound",
    price: 1200,
    description: "Non-invasive imaging of abdominal organs including liver, kidney, and gallbladder.",
    preparationInstructions: "6-hour fasting required. Drink 3-4 glasses of water 1 hour before test.",
    reportTime: "4-6 hours",
  },
  {
    id: "5",
    name: "Brain MRI",
    category: "MRI",
    price: 8000,
    description: "Detailed magnetic resonance imaging of brain structures.",
    preparationInstructions: "Remove all metal objects. Inform if you have any implants or claustrophobia.",
    reportTime: "24-48 hours",
  },
  {
    id: "6",
    name: "Thyroid Function Test",
    category: "Blood Test",
    price: 700,
    description: "Assessment of thyroid hormones T3, T4, and TSH levels.",
    preparationInstructions: "No special preparation required.",
    reportTime: "24 hours",
  },
]

export const bookings: Booking[] = [
  {
    id: "1",
    patientId: "1",
    testIds: ["1", "2"],
    appointmentDate: "2024-03-20",
    appointmentTime: "09:00",
    status: "completed",
    totalAmount: 1300,
    createdAt: "2024-03-15T10:00:00Z",
    notes: "Patient requested early morning slot",
  },
  {
    id: "2",
    patientId: "3",
    testIds: ["3"],
    appointmentDate: "2024-03-22",
    appointmentTime: "14:00",
    status: "confirmed",
    totalAmount: 600,
    createdAt: "2024-03-18T15:30:00Z",
  },
  {
    id: "3",
    patientId: "1",
    testIds: ["4", "6"],
    appointmentDate: "2024-03-25",
    appointmentTime: "11:00",
    status: "pending",
    totalAmount: 1900,
    createdAt: "2024-03-20T09:15:00Z",
  },
]

export const reports: Report[] = [
  {
    id: "1",
    bookingId: "1",
    patientId: "1",
    testId: "1",
    reportUrl: "/reports/cbc-john-doe-20240320.pdf",
    uploadedAt: "2024-03-21T10:00:00Z",
    uploadedBy: "2",
  },
  {
    id: "2",
    bookingId: "1",
    patientId: "1",
    testId: "2",
    reportUrl: "/reports/lipid-john-doe-20240320.pdf",
    uploadedAt: "2024-03-21T10:30:00Z",
    uploadedBy: "2",
  },
]

// Helper functions
export const getUserById = (id: string): User | undefined => {
  return users.find((user) => user.id === id)
}

export const getTestTypeById = (id: string): TestType | undefined => {
  return testTypes.find((test) => test.id === id)
}

export const getBookingsByPatientId = (patientId: string): Booking[] => {
  return bookings.filter((booking) => booking.patientId === patientId)
}

export const getReportsByPatientId = (patientId: string): Report[] => {
  return reports.filter((report) => report.patientId === patientId)
}

export const getBookingById = (id: string): Booking | undefined => {
  return bookings.find((booking) => booking.id === id)
}
