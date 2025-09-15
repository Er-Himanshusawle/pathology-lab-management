"use client"

import { useAuth } from "@/lib/auth"
import { AdminNav } from "@/components/admin-nav"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { bookings, users, getTestTypeById } from "@/lib/data"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Calendar, Clock, CheckCircle, AlertCircle, XCircle, Search, Filter, Check, X, Eye } from "lucide-react"

export default function AdminBookingsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [bookingStatuses, setBookingStatuses] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "admin")) {
      router.push("/admin/login")
    }
  }, [user, isLoading, router])

  useEffect(() => {
    // Initialize booking statuses
    const initialStatuses: Record<string, string> = {}
    bookings.forEach((booking) => {
      initialStatuses[booking.id] = booking.status
    })
    setBookingStatuses(initialStatuses)
  }, [])

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (!user || user.role !== "admin") {
    return null
  }

  // Filter bookings
  const filteredBookings = bookings.filter((booking) => {
    const patient = users.find((u) => u.id === booking.patientId)
    const matchesSearch = patient?.name.toLowerCase().includes(searchTerm.toLowerCase()) || false
    const currentStatus = bookingStatuses[booking.id] || booking.status
    const matchesStatus = filterStatus === "all" || currentStatus === filterStatus
    return matchesSearch && matchesStatus
  })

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

  const handleStatusChange = (bookingId: string, newStatus: string) => {
    setBookingStatuses((prev) => ({
      ...prev,
      [bookingId]: newStatus,
    }))
    // In a real app, this would make an API call to update the booking status
    console.log(`Updated booking ${bookingId} to ${newStatus}`)
  }

  const statusCounts = {
    all: bookings.length,
    pending: Object.values(bookingStatuses).filter((status) => status === "pending").length,
    confirmed: Object.values(bookingStatuses).filter((status) => status === "confirmed").length,
    completed: Object.values(bookingStatuses).filter((status) => status === "completed").length,
    cancelled: Object.values(bookingStatuses).filter((status) => status === "cancelled").length,
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Booking Management</h1>
          <p className="text-muted-foreground">View and manage all patient appointments and test bookings.</p>
        </div>

        {/* Search and Filter */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by patient name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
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
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bookings List */}
        {sortedBookings.length > 0 ? (
          <div className="space-y-6">
            {sortedBookings.map((booking) => {
              const patient = users.find((u) => u.id === booking.patientId)
              const currentStatus = bookingStatuses[booking.id] || booking.status

              return (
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
                      <Badge className={getStatusColor(currentStatus)}>
                        {getStatusIcon(currentStatus)}
                        <span className="ml-1 capitalize">{currentStatus}</span>
                      </Badge>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-6">
                      <div>
                        <h4 className="font-medium text-foreground mb-2">Patient Information</h4>
                        <div className="space-y-1 text-sm">
                          <p className="font-medium">{patient?.name}</p>
                          <p className="text-muted-foreground">{patient?.email}</p>
                          <p className="text-muted-foreground">{patient?.phone}</p>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-foreground mb-2">Appointment Details</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span>{new Date(booking.appointmentDate).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span>{booking.appointmentTime}</span>
                          </div>
                          <div className="flex justify-between items-center pt-2">
                            <span className="font-medium">Total:</span>
                            <span className="font-bold text-primary">₹{booking.totalAmount}</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-foreground mb-2">Tests Ordered</h4>
                        <div className="space-y-1">
                          {booking.testIds.map((testId) => {
                            const testType = getTestTypeById(testId)
                            return testType ? (
                              <div key={testId} className="text-sm p-2 bg-muted/50 rounded">
                                <p className="font-medium">{testType.name}</p>
                                <p className="text-xs text-muted-foreground">{testType.category}</p>
                              </div>
                            ) : null
                          })}
                        </div>
                      </div>
                    </div>

                    {booking.notes && (
                      <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                        <h4 className="font-medium text-foreground mb-1">Patient Notes:</h4>
                        <p className="text-sm text-muted-foreground">{booking.notes}</p>
                      </div>
                    )}

                    <div className="flex justify-between items-center mt-6 pt-4 border-t">
                      <div className="flex gap-2">
                        {currentStatus === "pending" && (
                          <>
                            <Button
                              size="sm"
                              onClick={() => handleStatusChange(booking.id, "confirmed")}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <Check className="h-4 w-4 mr-2" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleStatusChange(booking.id, "cancelled")}
                            >
                              <X className="h-4 w-4 mr-2" />
                              Reject
                            </Button>
                          </>
                        )}
                        {currentStatus === "confirmed" && (
                          <Button
                            size="sm"
                            onClick={() => handleStatusChange(booking.id, "completed")}
                            className="bg-blue-600 hover:bg-blue-700"
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Mark Complete
                          </Button>
                        )}
                      </div>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        ) : (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-12">
                <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {searchTerm || filterStatus !== "all" ? "No bookings found" : "No bookings yet"}
                </h3>
                <p className="text-muted-foreground">
                  {searchTerm || filterStatus !== "all"
                    ? "Try adjusting your search or filter criteria."
                    : "Patient bookings will appear here once they start booking tests."}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
