"use client"

import { useAuth } from "@/lib/auth"
import { PatientNav } from "@/components/patient-nav"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { getReportsByPatientId, getTestTypeById, getBookingById } from "@/lib/data"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { FileText, Download, Search, Calendar, Filter } from "lucide-react"

export default function PatientReportsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")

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

  const userReports = getReportsByPatientId(user.id)

  // Filter reports based on search and category
  const filteredReports = userReports.filter((report) => {
    const testType = getTestTypeById(report.testId)
    const matchesSearch = testType?.name.toLowerCase().includes(searchTerm.toLowerCase()) || false
    const matchesCategory = filterCategory === "all" || testType?.category === filterCategory
    return matchesSearch && matchesCategory
  })

  // Get unique categories for filter
  const categories = Array.from(
    new Set(userReports.map((report) => getTestTypeById(report.testId)?.category).filter(Boolean)),
  )

  const handleDownload = (reportUrl: string, testName: string) => {
    // In a real app, this would download the actual PDF
    console.log(`Downloading report: ${reportUrl}`)
    alert(`Downloading ${testName} report...`)
  }

  return (
    <div className="min-h-screen bg-background">
      <PatientNav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">My Reports</h1>
          <p className="text-muted-foreground">Download and view your test reports and medical documents.</p>
        </div>

        {/* Search and Filter */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search reports by test name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="px-3 py-2 border border-border rounded-md bg-background"
                >
                  <option value="all">All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reports List */}
        {filteredReports.length > 0 ? (
          <div className="grid gap-6">
            {filteredReports.map((report) => {
              const testType = getTestTypeById(report.testId)
              const booking = getBookingById(report.bookingId)

              return (
                <Card key={report.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <FileText className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">{testType?.name}</h3>
                            <Badge variant="secondary" className="text-xs">
                              {testType?.category}
                            </Badge>
                          </div>
                        </div>

                        <div className="ml-13 space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>Report Date: {new Date(report.uploadedAt).toLocaleDateString()}</span>
                          </div>
                          {booking && (
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              <span>Test Date: {new Date(booking.appointmentDate).toLocaleDateString()}</span>
                            </div>
                          )}
                          <p>Report ID: {report.id}</p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Button
                          onClick={() => handleDownload(report.reportUrl, testType?.name || "Report")}
                          className="flex items-center gap-2"
                        >
                          <Download className="h-4 w-4" />
                          Download PDF
                        </Button>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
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
                <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {searchTerm || filterCategory !== "all" ? "No reports found" : "No reports available"}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {searchTerm || filterCategory !== "all"
                    ? "Try adjusting your search or filter criteria."
                    : "Your test reports will appear here once they are ready."}
                </p>
                {!searchTerm && filterCategory === "all" && (
                  <Button onClick={() => router.push("/patient/book-test")}>Book a Test</Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
