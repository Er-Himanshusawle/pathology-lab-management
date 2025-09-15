import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { testTypes } from "@/lib/data"
import Link from "next/link"
import { Microscope, Heart, Shield, Clock, ArrowLeft, Stethoscope, Activity } from "lucide-react"

export default function ServicesPage() {
  const groupedServices = testTypes.reduce(
    (acc, service) => {
      if (!acc[service.category]) {
        acc[service.category] = []
      }
      acc[service.category].push(service)
      return acc
    },
    {} as Record<string, typeof testTypes>,
  )

  const getIconForCategory = (category: string) => {
    switch (category) {
      case "Blood Test":
        return <Heart className="h-6 w-6 text-primary" />
      case "X-Ray":
        return <Shield className="h-6 w-6 text-primary" />
      case "Ultrasound":
        return <Stethoscope className="h-6 w-6 text-primary" />
      case "MRI":
        return <Activity className="h-6 w-6 text-primary" />
      default:
        return <Microscope className="h-6 w-6 text-primary" />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-background border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Microscope className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">PathLab Pro</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/services" className="text-primary font-medium">
                Services
              </Link>
              <Link href="/about" className="text-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
                Contact
              </Link>
              <Link href="/patient/login">
                <Button variant="outline" size="sm">
                  Patient Login
                </Button>
              </Link>
              <Link href="/admin/login">
                <Button size="sm">Admin Login</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">Our Diagnostic Services</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Comprehensive range of diagnostic tests with state-of-the-art technology, expert analysis, and quick
            turnaround times.
          </p>
        </div>

        {/* Services by Category */}
        <div className="space-y-12">
          {Object.entries(groupedServices).map(([category, services]) => (
            <div key={category}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  {getIconForCategory(category)}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{category}</h2>
                  <p className="text-muted-foreground">
                    {services.length} test{services.length > 1 ? "s" : ""} available
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service) => (
                  <Card key={service.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                        <Badge variant="secondary">{service.category}</Badge>
                      </div>
                      <CardDescription>{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-2xl font-bold text-primary">₹{service.price}</span>
                          <span className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {service.reportTime}
                          </span>
                        </div>

                        <div className="bg-muted/50 p-3 rounded-lg">
                          <h4 className="font-medium text-foreground mb-1">Preparation Instructions:</h4>
                          <p className="text-sm text-muted-foreground">{service.preparationInstructions}</p>
                        </div>

                        <Link href="/patient/book-test" className="block">
                          <Button className="w-full">Book This Test</Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-primary/5 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">Need Help Choosing the Right Test?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our medical experts are here to help you select the most appropriate diagnostic tests based on your symptoms
            and medical history.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg">Consult Our Experts</Button>
            </Link>
            <Link href="/patient/book-test">
              <Button variant="outline" size="lg">
                Book Multiple Tests
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
