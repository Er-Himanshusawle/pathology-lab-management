"use client"

import { useAuth } from "@/lib/auth"
import { PatientNav } from "@/components/patient-nav"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getBookingsByPatientId, getTestTypeById } from "@/lib/data"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Calendar, Clock, CheckCircle, AlertCircle, XCircle, Plus, Filter } from "lucide-react"

export default function PatientHistoryPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [filterStatus, setFilterStatus] = useState("all")

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "patient")) {
      router.push("/patient/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (!user || user.role !== "patient") {
    return null
  }

  const userBookings = getBookingsByPatientId(user.id)

  // Filter bookings by status
  const filteredBookings =
    filterStatus === "all" ? userBookings : userBookings.filter((booking) => booking.status === filterStatus)

  // Sort by date (newest first)
  const sortedBookings = filteredBookings.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200"
      case "confirmed":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4" />
      case "confirmed":
        return <Clock className="h-4 w-4" />
      case "pending":
        return <AlertCircle className="h-4 w-4" />
      case "cancelled":
        return <XCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const statusCounts = {
    all: userBookings.length,
    pending: userBookings.filter((b) => b.status === "pending").length,
    confirmed: userBookings.filter((b) => b.status === "confirmed").length,
    completed: userBookings.filter((b) => b.status === "completed").length,
    cancelled: userBookings.filter((b) => b.status === "cancelled").length,
  }

  return (
    <div className="min-h-screen bg-background">
      <PatientNav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Booking History</h1>
            <p className="text-muted-foreground">View all your past and current test appointments.</p>
          </div>
          <Button onClick={() => router.push("/patient/book-test")}>
            <Plus className="h-4 w-4 mr-2" />
            Book New Test
          </Button>
        </div>

        {/* Status Filter */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">Filter by Status:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(statusCounts).map(([status, count]) => (
                <Button
                  key={status}
                  variant={filterStatus === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterStatus(status)}
                  className="capitalize"
                >
                  {status} ({count})
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Bookings List */}
        {sortedBookings.length > 0 ? (
          <div className="space-y-6">
            {sortedBookings.map((booking) => (
              <Card key={booking.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Booking #{booking.id}</h3>
                        <p className="text-sm text-muted-foreground">
                          Booked on {new Date(booking.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(booking.status)}>
                      {getStatusIcon(booking.status)}
                      <span className="ml-1 capitalize">{booking.status}</span>
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Test Details</h4>
                      <div className="space-y-2">
                        {booking.testIds.map((testId) => {
                          const testType = getTestTypeById(testId)
                          return testType ? (
                            <div key={testId} className="flex justify-between items-center p-2 bg-muted/50 rounded">
                              <div>
                                <p className="font-medium text-sm">{testType.name}</p>
                                <p className="text-xs text-muted-foreground">{testType.category}</p>
                              </div>
                              <span className="text-sm font-medium">₹{testType.price}</span>
                            </div>
                          ) : null
                        })}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-foreground mb-2">Appointment Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>{new Date(booking.appointmentDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{booking.appointmentTime}</span>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t">
                          <span className="font-medium">Total Amount:</span>
                          <span className="font-bold text-primary">₹{booking.totalAmount}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {booking.notes && (
                    <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                      <h4 className="font-medium text-foreground mb-1">Notes:</h4>
                      <p className="text-sm text-muted-foreground">{booking.notes}</p>
                    </div>
                  )}

                  <div className="flex justify-end gap-2 mt-4 pt-4 border-t">
                    {booking.status === "pending" && (
                      <Button variant="outline" size="sm">
                        Modify Booking
                      </Button>
                    )}
                    {booking.status === "completed" && (
                      <Button variant="outline" size="sm" onClick={() => router.push("/patient/reports")}>
                        View Reports
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-12">
                <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {filterStatus === "all" ? "No bookings yet" : `No ${filterStatus} bookings`}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {filterStatus === "all"
                    ? "Start by booking your first test appointment."
                    : `You don't have any ${filterStatus} bookings at the moment.`}
                </p>
                <Button onClick={() => router.push("/patient/book-test")}>
                  <Plus className="h-4 w-4 mr-2" />
                  Book Your First Test
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
