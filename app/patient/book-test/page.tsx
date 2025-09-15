"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth"
import { PatientNav } from "@/components/patient-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { testTypes } from "@/lib/data"
import { useRouter } from "next/navigation"
import { Calendar, Clock, ShoppingCart, CheckCircle, Loader2 } from "lucide-react"

export default function BookTestPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [selectedTests, setSelectedTests] = useState<string[]>([])
  const [appointmentDate, setAppointmentDate] = useState("")
  const [appointmentTime, setAppointmentTime] = useState("")
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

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

  const handleTestSelection = (testId: string, checked: boolean) => {
    if (checked) {
      setSelectedTests((prev) => [...prev, testId])
    } else {
      setSelectedTests((prev) => prev.filter((id) => id !== testId))
    }
  }

  const calculateTotal = () => {
    return selectedTests.reduce((total, testId) => {
      const test = testTypes.find((t) => t.id === testId)
      return total + (test?.price || 0)
    }, 0)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setShowSuccess(true)
    setIsSubmitting(false)

    // Reset form after success
    setTimeout(() => {
      setShowSuccess(false)
      setSelectedTests([])
      setAppointmentDate("")
      setAppointmentTime("")
      setNotes("")
    }, 3000)
  }

  const groupedTests = testTypes.reduce(
    (acc, test) => {
      if (!acc[test.category]) {
        acc[test.category] = []
      }
      acc[test.category].push(test)
      return acc
    },
    {} as Record<string, typeof testTypes>,
  )

  const timeSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
  ]

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-background">
        <PatientNav />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Booking Confirmed!</h2>
              <p className="text-muted-foreground mb-4">
                Your test appointment has been successfully booked. You will receive a confirmation email shortly.
              </p>
              <div className="space-y-2 text-sm text-muted-foreground mb-6">
                <p>Booking ID: #BK{Date.now().toString().slice(-6)}</p>
                <p>Date: {new Date(appointmentDate).toLocaleDateString()}</p>
                <p>Time: {appointmentTime}</p>
                <p>Total Amount: ₹{calculateTotal()}</p>
              </div>
              <Button onClick={() => router.push("/patient/dashboard")}>Go to Dashboard</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <PatientNav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Book a Test</h1>
          <p className="text-muted-foreground">Select your tests and choose a convenient appointment time.</p>
        </div>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
          {/* Test Selection */}
          <div className="lg:col-span-2 space-y-6">
            {Object.entries(groupedTests).map(([category, tests]) => (
              <Card key={category}>
                <CardHeader>
                  <CardTitle className="text-lg">{category}</CardTitle>
                  <CardDescription>Select the tests you need from this category</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {tests.map((test) => (
                      <div key={test.id} className="flex items-start space-x-3 p-4 border border-border rounded-lg">
                        <Checkbox
                          id={test.id}
                          checked={selectedTests.includes(test.id)}
                          onCheckedChange={(checked) => handleTestSelection(test.id, checked as boolean)}
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <Label htmlFor={test.id} className="font-medium cursor-pointer">
                              {test.name}
                            </Label>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-primary">₹{test.price}</span>
                              <Badge variant="secondary" className="text-xs">
                                <Clock className="h-3 w-3 mr-1" />
                                {test.reportTime}
                              </Badge>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{test.description}</p>
                          <p className="text-xs text-muted-foreground">
                            <strong>Preparation:</strong> {test.preparationInstructions}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Booking Details */}
          <div className="space-y-6">
            {/* Selected Tests Summary */}
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Booking Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedTests.length > 0 ? (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      {selectedTests.map((testId) => {
                        const test = testTypes.find((t) => t.id === testId)
                        return test ? (
                          <div key={testId} className="flex justify-between text-sm">
                            <span>{test.name}</span>
                            <span>₹{test.price}</span>
                          </div>
                        ) : null
                      })}
                    </div>
                    <div className="border-t pt-2">
                      <div className="flex justify-between font-semibold">
                        <span>Total Amount:</span>
                        <span className="text-primary">₹{calculateTotal()}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm">No tests selected</p>
                )}
              </CardContent>
            </Card>

            {/* Appointment Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Appointment Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Preferred Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={appointmentDate}
                    onChange={(e) => setAppointmentDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time">Preferred Time</Label>
                  <select
                    id="time"
                    value={appointmentTime}
                    onChange={(e) => setAppointmentTime(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                    required
                  >
                    <option value="">Select time</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any special instructions or requirements..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={selectedTests.length === 0 || !appointmentDate || !appointmentTime || isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Booking...
                    </>
                  ) : (
                    `Book Tests - ₹${calculateTotal()}`
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </form>
      </div>
    </div>
  )
}
