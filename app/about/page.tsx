import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Microscope, ArrowLeft, Users, Award, Clock, Shield, Heart, Target, Eye, CheckCircle } from "lucide-react"

export default function AboutPage() {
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
              <Link href="/services" className="text-foreground hover:text-primary transition-colors">
                Services
              </Link>
              <Link href="/about" className="text-primary font-medium">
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
        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">About PathLab Pro</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Leading the way in diagnostic excellence with 25+ years of trusted service, cutting-edge technology, and
            unwavering commitment to patient care.
          </p>
        </div>

        {/* Hero Image and Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img src="/placeholder-peoa7.png" alt="PathLab Pro laboratory" className="rounded-lg shadow-lg" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
            <p className="text-muted-foreground mb-4">
              Founded in 1999, PathLab Pro began as a small diagnostic center with a big vision: to provide accurate,
              reliable, and accessible healthcare diagnostics to our community. Over the years, we have grown into one
              of the region's most trusted pathology laboratories.
            </p>
            <p className="text-muted-foreground mb-6">
              Our journey has been marked by continuous innovation, investment in cutting-edge technology, and an
              unwavering commitment to quality. Today, we serve over 50,000 patients annually and partner with hundreds
              of healthcare providers.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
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
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <Card className="text-center p-8">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground">
                To provide accurate, timely, and accessible diagnostic services that empower healthcare providers and
                patients to make informed decisions about their health.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center p-8">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground">
                To be the leading diagnostic laboratory in the region, recognized for excellence in quality, innovation,
                and patient care.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center p-8">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Our Values</h3>
              <p className="text-muted-foreground">
                Integrity, excellence, compassion, and innovation guide everything we do. We are committed to treating
                every patient with dignity and respect.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Why Choose Us */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Why Choose PathLab Pro?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">99.9% Accuracy</h3>
              <p className="text-sm text-muted-foreground">
                State-of-the-art equipment and rigorous quality control ensure the highest accuracy rates.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Quick Turnaround</h3>
              <p className="text-sm text-muted-foreground">
                Most test results available within 24 hours, with emergency services available 24/7.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">NABL Certified</h3>
              <p className="text-sm text-muted-foreground">
                Accredited by the National Accreditation Board for Testing and Calibration Laboratories.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Expert Team</h3>
              <p className="text-sm text-muted-foreground">
                Highly qualified pathologists and technicians with years of experience.
              </p>
            </div>
          </div>
        </div>

        {/* Certifications and Achievements */}
        <div className="bg-muted/30 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-8">Certifications & Achievements</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Quality Certifications</h3>
              <ul className="space-y-3">
                {[
                  "NABL Accreditation (ISO 15189:2012)",
                  "ISO 9001:2015 Quality Management",
                  "CAP (College of American Pathologists) Certification",
                  "NABH Pre-Entry Level Certification",
                ].map((cert, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Awards & Recognition</h3>
              <ul className="space-y-3">
                {[
                  "Best Diagnostic Lab - Healthcare Excellence Awards 2023",
                  "Quality Excellence Award - Medical Association 2022",
                  "Customer Service Excellence - Regional Healthcare 2021",
                  "Innovation in Diagnostics - MedTech Awards 2020",
                ].map((award, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{award}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-primary/5 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-foreground mb-4">Experience the PathLab Pro Difference</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join thousands of satisfied patients and healthcare providers who trust us with their diagnostic needs. Book
            your test today and experience our commitment to excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/patient/book-test">
              <Button size="lg">Book a Test</Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
