import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { testTypes } from "@/lib/data"
import Link from "next/link"
import { Microscope, Heart, Shield, Clock, MapPin, Phone, Mail, Star, Users, Award, Stethoscope } from "lucide-react"

export default function HomePage() {
  const featuredServices = testTypes.slice(0, 4)

  return (
    <div className="min-h-screen">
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
              <Link href="/services" className="text-foreground hover:text-primary transition-colors">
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

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
                Advanced Diagnostic Services You Can Trust
              </h1>
              <p className="text-xl text-muted-foreground mb-8 text-pretty">
                State-of-the-art pathology lab with comprehensive testing services, accurate results, and exceptional
                patient care. Your health is our priority.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/patient/book-test">
                  <Button size="lg" className="w-full sm:w-auto">
                    Book a Test
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                    View Services
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="/placeholder-ok8tm.png"
                alt="Modern pathology laboratory"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Our Diagnostic Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive range of diagnostic tests with cutting-edge technology and expert analysis
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredServices.map((service) => (
              <Card key={service.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    {service.category === "Blood Test" && <Heart className="h-6 w-6 text-primary" />}
                    {service.category === "X-Ray" && <Shield className="h-6 w-6 text-primary" />}
                    {service.category === "Ultrasound" && <Stethoscope className="h-6 w-6 text-primary" />}
                    {service.category === "MRI" && <Microscope className="h-6 w-6 text-primary" />}
                  </div>
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                  <Badge variant="secondary" className="w-fit">
                    {service.category}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-primary">₹{service.price}</span>
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {service.reportTime}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/services">
              <Button variant="outline" size="lg">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/placeholder-noobb.png"
                alt="Medical professionals at work"
                className="rounded-lg shadow-lg"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                25+ Years of Excellence in Diagnostics
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                PathLab Pro has been at the forefront of diagnostic medicine, providing accurate and timely test results
                to healthcare providers and patients across the region.
              </p>
              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">50,000+</div>
                    <div className="text-sm text-muted-foreground">Patients Served</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">NABL Certified</div>
                    <div className="text-sm text-muted-foreground">Quality Assured</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">24/7</div>
                    <div className="text-sm text-muted-foreground">Emergency Services</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">99.9%</div>
                    <div className="text-sm text-muted-foreground">Accuracy Rate</div>
                  </div>
                </div>
              </div>
              <Link href="/about">
                <Button variant="outline">Learn More About Us</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">What Our Patients Say</h2>
            <p className="text-xl text-muted-foreground">
              Trusted by thousands of patients and healthcare professionals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Rajesh Kumar",
                role: "Cardiologist",
                content:
                  "PathLab Pro consistently delivers accurate results with quick turnaround times. Their professionalism and attention to detail make them our preferred diagnostic partner.",
                rating: 5,
              },
              {
                name: "Priya Sharma",
                role: "Patient",
                content:
                  "The online booking system is so convenient, and the staff is incredibly caring. I received my reports within hours, and the quality of service exceeded my expectations.",
                rating: 5,
              },
              {
                name: "Dr. Meera Patel",
                role: "General Physician",
                content:
                  "I've been referring patients to PathLab Pro for over 5 years. Their comprehensive test menu and reliable results have made my practice more efficient.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.content}"</p>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Get in Touch</h2>
            <p className="text-xl text-muted-foreground">Visit us or contact our team for any inquiries</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Visit Our Lab</h3>
                    <p className="text-muted-foreground">
                      123 Medical Center Drive
                      <br />
                      Healthcare District
                      <br />
                      Mumbai, Maharashtra 400001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Call Us</h3>
                    <p className="text-muted-foreground">
                      Emergency: +91 9876543210
                      <br />
                      Appointments: +91 9876543211
                      <br />
                      Reports: +91 9876543212
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Email Us</h3>
                    <p className="text-muted-foreground">
                      info@pathlabpro.com
                      <br />
                      reports@pathlabpro.com
                      <br />
                      support@pathlabpro.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-background rounded-lg p-8 shadow-lg">
              <h3 className="text-xl font-semibold text-foreground mb-6">Our Location</h3>
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">Interactive Map</p>
                  <p className="text-sm text-muted-foreground">123 Medical Center Drive, Mumbai</p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <Link href="/contact">
                  <Button>Get Directions</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Microscope className="h-6 w-6" />
                <span className="text-lg font-bold">PathLab Pro</span>
              </div>
              <p className="text-background/80 text-sm">
                Leading diagnostic laboratory providing accurate and timely test results with state-of-the-art
                technology and expert care.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/services" className="text-background/80 hover:text-background transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-background/80 hover:text-background transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-background/80 hover:text-background transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/patient/login" className="text-background/80 hover:text-background transition-colors">
                    Patient Portal
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="text-background/80">Blood Tests</span>
                </li>
                <li>
                  <span className="text-background/80">Imaging Services</span>
                </li>
                <li>
                  <span className="text-background/80">Pathology</span>
                </li>
                <li>
                  <span className="text-background/80">Home Collection</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-sm">
                <li className="text-background/80">+91 9876543210</li>
                <li className="text-background/80">info@pathlabpro.com</li>
                <li className="text-background/80">Mumbai, Maharashtra</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-background/20 mt-8 pt-8 text-center">
            <p className="text-background/60 text-sm">
              © 2024 PathLab Pro. All rights reserved. |
              <Link href="/privacy" className="hover:text-background transition-colors ml-1">
                Privacy Policy
              </Link>{" "}
              |
              <Link href="/terms" className="hover:text-background transition-colors ml-1">
                Terms of Service
              </Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
