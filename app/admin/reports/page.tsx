"use client"

import type React from "react"

import { useAuth } from "@/lib/auth"
import { AdminNav } from "@/components/admin-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { bookings, users, reports, getTestTypeById } from "@/lib/data"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { FileText, Upload, Search, Download, CheckCircle, Loader2 } from "lucide-react"

export default function AdminReportsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedBooking, setSelectedBooking] = useState("")
  const [selectedTest, setSelectedTest] = useState("")
  const [uploadingReports, setUploadingReports] = useState<Record<string, boolean>>({})
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null)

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

  // Get completed bookings that don't have reports yet
  const completedBookings = bookings.filter((booking) => booking.status === "completed")
  const bookingsNeedingReports = completedBookings.filter((booking) => {
    return booking.testIds.some((testId) => {
      return !reports.some((report) => report.bookingId === booking.id && report.testId === testId)
    })
  })

  // Filter bookings for search
  const filteredBookings = bookingsNeedingReports.filter((booking) => {
    const patient = users.find((u) => u.id === booking.patientId)
    return patient?.name.toLowerCase().includes(searchTerm.toLowerCase()) || false
  })

  // Get tests for selected booking that don't have reports
  const getTestsForBooking = (bookingId: string) => {
    const booking = bookings.find((b) => b.id === bookingId)
    if (!booking) return []

    return booking.testIds.filter((testId) => {
      return !reports.some((report) => report.bookingId === bookingId && report.testId === testId)
    })
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !selectedBooking || !selectedTest) return

    const reportKey = `${selectedBooking}-${selectedTest}`
    setUploadingReports((prev) => ({ ...prev, [reportKey]: true }))

    // Simulate file upload
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setUploadingReports((prev) => ({ ...prev, [reportKey]: false }))
    setUploadSuccess(`Report uploaded successfully for ${getTestTypeById(selectedTest)?.name}`)

    // Reset form
    setSelectedBooking("")
    setSelectedTest("")
    e.target.value = ""

    // Clear success message after 3 seconds
    setTimeout(() => setUploadSuccess(null), 3000)
  }

  const handleDownload = (reportUrl: string, testName: string) => {
    console.log(`Downloading report: ${reportUrl}`)
    alert(`Downloading ${testName} report...`)
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Report Management</h1>
          <p className="text-muted-foreground">Upload test reports and manage patient documents.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Reports */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Upload New Report
              </CardTitle>
              <CardDescription>Upload PDF reports for completed tests</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {uploadSuccess && (
                <div className="p-3 bg-green-100 border border-green-200 rounded-lg flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-green-800">{uploadSuccess}</span>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="booking">Select Booking</Label>
                <select
                  id="booking"
                  value={selectedBooking}
                  onChange={(e) => {
                    setSelectedBooking(e.target.value)
                    setSelectedTest("")
                  }}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background"
                >
                  <option value="">Choose a booking...</option>
                  {filteredBookings.map((booking) => {
                    const patient = users.find((u) => u.id === booking.patientId)
                    return (
                      <option key={booking.id} value={booking.id}>
                        {patient?.name} - {new Date(booking.appointmentDate).toLocaleDateString()} (#{booking.id})
                      </option>
                    )
                  })}
                </select>
              </div>

              {selectedBooking && (
                <div className="space-y-2">
                  <Label htmlFor="test">Select Test</Label>
                  <select
                    id="test"
                    value={selectedTest}
                    onChange={(e) => setSelectedTest(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  >
                    <option value="">Choose a test...</option>
                    {getTestsForBooking(selectedBooking).map((testId) => {
                      const testType = getTestTypeById(testId)
                      return testType ? (
                        <option key={testId} value={testId}>
                          {testType.name} ({testType.category})
                        </option>
                      ) : null
                    })}
                  </select>
                </div>
              )}

              {selectedBooking && selectedTest && (
                <div className="space-y-2">
                  <Label htmlFor="report-file">Upload Report (PDF)</Label>
                  <Input
                    id="report-file"
                    type="file"
                    accept=".pdf"
                    onChange={handleFileUpload}
                    disabled={uploadingReports[`${selectedBooking}-${selectedTest}`]}
                  />
                  {uploadingReports[`${selectedBooking}-${selectedTest}`] && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Uploading report...
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Pending Reports */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Pending Reports
              </CardTitle>
              <CardDescription>Tests that need report uploads</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by patient name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {filteredBookings.length > 0 ? (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {filteredBookings.map((booking) => {
                    const patient = users.find((u) => u.id === booking.patientId)
                    const pendingTests = getTestsForBooking(booking.id)

                    return (
                      <div key={booking.id} className="p-4 border border-border rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-medium text-foreground">{patient?.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {new Date(booking.appointmentDate).toLocaleDateString()}
                            </p>
                          </div>
                          <Badge variant="secondary">#{booking.id}</Badge>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-muted-foreground">Pending Reports:</p>
                          {pendingTests.map((testId) => {
                            const testType = getTestTypeById(testId)
                            return testType ? (
                              <div key={testId} className="text-xs p-2 bg-yellow-50 border border-yellow-200 rounded">
                                {testType.name} ({testType.category})
                              </div>
                            ) : null
                          })}
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    {searchTerm ? "No matching pending reports" : "All reports are up to date!"}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Uploaded Reports */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Recently Uploaded Reports</CardTitle>
            <CardDescription>Latest reports uploaded to the system</CardDescription>
          </CardHeader>
          <CardContent>
            {reports.length > 0 ? (
              <div className="space-y-4">
                {reports
                  .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())
                  .slice(0, 10)
                  .map((report) => {
                    const testType = getTestTypeById(report.testId)
                    const patient = users.find((u) => u.id === report.patientId)
                    const booking = bookings.find((b) => b.id === report.bookingId)

                    return (
                      <div
                        key={report.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <FileText className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{testType?.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {patient?.name} - {booking && new Date(booking.appointmentDate).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="text-right text-sm text-muted-foreground">
                            <p>Uploaded: {new Date(report.uploadedAt).toLocaleDateString()}</p>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDownload(report.reportUrl, testType?.name || "Report")}
                          >
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                        </div>
                      </div>
                    )
                  })}
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No reports uploaded yet</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
