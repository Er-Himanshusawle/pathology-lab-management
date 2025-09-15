"use client"

import { useAuth } from "@/lib/auth"
import { AdminNav } from "@/components/admin-nav"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { users, bookings, reports } from "@/lib/data"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { UsersIcon, Search, Calendar, FileText, Phone, Mail, Eye } from "lucide-react"

export default function AdminPatientsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "admin")) {
      router.push("/admin/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (!user || user.role !== "admin") {
    return null
  }

  // Get only patients
  const patients = users.filter((u) => u.role === "patient")

  // Filter patients based on search
  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  // Get patient statistics
  const getPatientStats = (patientId: string) => {
    const patientBookings = bookings.filter((b) => b.patientId === patientId)
    const patientReports = reports.filter((r) => r.patientId === patientId)
    const totalSpent = patientBookings.reduce((sum, booking) => sum + booking.totalAmount, 0)

    return {
      totalBookings: patientBookings.length,
      totalReports: patientReports.length,
      totalSpent,
      lastVisit:
        patientBookings.length > 0
          ? new Date(Math.max(...patientBookings.map((b) => new Date(b.appointmentDate).getTime())))
          : null,
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Patient Management</h1>
          <p className="text-muted-foreground">View and manage all registered patients and their information.</p>
        </div>

        {/* Search */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search patients by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Patient Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Patients</p>
                  <p className="text-2xl font-bold text-foreground">{patients.length}</p>
                </div>
                <UsersIcon className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Patients</p>
                  <p className="text-2xl font-bold text-foreground">
                    {patients.filter((p) => bookings.some((b) => b.patientId === p.id)).length}
                  </p>
                </div>
                <Calendar className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">New This Month</p>
                  <p className="text-2xl font-bold text-foreground">
                    {
                      patients.filter((p) => {
                        const createdDate = new Date(p.createdAt)
                        const now = new Date()
                        return (
                          createdDate.getMonth() === now.getMonth() && createdDate.getFullYear() === now.getFullYear()
                        )
                      }).length
                    }
                  </p>
                </div>
                <UsersIcon className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">With Reports</p>
                  <p className="text-2xl font-bold text-foreground">
                    {patients.filter((p) => reports.some((r) => r.patientId === p.id)).length}
                  </p>
                </div>
                <FileText className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Patients List */}
        {filteredPatients.length > 0 ? (
          <div className="grid gap-6">
            {filteredPatients.map((patient) => {
              const stats = getPatientStats(patient.id)

              return (
                <Card key={patient.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                          <UsersIcon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground text-lg">{patient.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            Patient since {new Date(patient.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <Badge variant="secondary">ID: {patient.id}</Badge>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <div>
                        <h4 className="font-medium text-foreground mb-2">Contact Information</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <span>{patient.email}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span>{patient.phone}</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-foreground mb-2">Booking Statistics</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Total Bookings:</span>
                            <span className="font-medium">{stats.totalBookings}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Available Reports:</span>
                            <span className="font-medium">{stats.totalReports}</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-foreground mb-2">Financial Summary</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Total Spent:</span>
                            <span className="font-medium text-primary">₹{stats.totalSpent.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Avg per Visit:</span>
                            <span className="font-medium">
                              ₹
                              {stats.totalBookings > 0
                                ? Math.round(stats.totalSpent / stats.totalBookings).toLocaleString()
                                : 0}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-foreground mb-2">Last Activity</h4>
                        <div className="space-y-1 text-sm">
                          {stats.lastVisit ? (
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <span>{stats.lastVisit.toLocaleDateString()}</span>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">No visits yet</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 mt-6 pt-4 border-t">
                      <Button variant="outline" size="sm">
                        <Calendar className="h-4 w-4 mr-2" />
                        View Bookings
                      </Button>
                      <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4 mr-2" />
                        View Reports
                      </Button>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View Profile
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
                <UsersIcon className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {searchTerm ? "No patients found" : "No patients registered"}
                </h3>
                <p className="text-muted-foreground">
                  {searchTerm
                    ? "Try adjusting your search criteria."
                    : "Patient information will appear here once users start registering."}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
