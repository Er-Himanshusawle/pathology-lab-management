"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Microscope, ArrowLeft, Shield, Eye, Lock, FileText } from "lucide-react"

export default function PrivacyPolicyPage() {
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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4 flex items-center gap-3">
            <Shield className="h-10 w-10 text-primary" />
            Privacy Policy
          </h1>
          <p className="text-xl text-muted-foreground">Last updated: March 15, 2024</p>
        </div>

        <div className="space-y-8">
          {/* Introduction */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Introduction</h2>
              <p className="text-muted-foreground mb-4">
                PathLab Pro ("we," "our," or "us") is committed to protecting your privacy and ensuring the security of
                your personal and health information. This Privacy Policy explains how we collect, use, disclose, and
                safeguard your information when you visit our website, use our services, or interact with us.
              </p>
              <p className="text-muted-foreground">
                By using our services, you consent to the collection and use of information in accordance with this
                policy. We comply with all applicable privacy laws and regulations, including HIPAA (Health Insurance
                Portability and Accountability Act) and other relevant healthcare privacy standards.
              </p>
            </CardContent>
          </Card>

          {/* Information We Collect */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Eye className="h-6 w-6 text-primary" />
                Information We Collect
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Personal Information</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Name, address, phone number, and email address</li>
                    <li>Date of birth and gender</li>
                    <li>Insurance information and payment details</li>
                    <li>Emergency contact information</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Health Information</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Medical history and current health conditions</li>
                    <li>Test results and diagnostic reports</li>
                    <li>Physician orders and referrals</li>
                    <li>Treatment and medication information</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Technical Information</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>IP address and browser information</li>
                    <li>Website usage data and cookies</li>
                    <li>Device information and operating system</li>
                    <li>Login credentials and account preferences</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* How We Use Information */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">How We Use Your Information</h2>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Healthcare Services</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Providing diagnostic testing and laboratory services</li>
                    <li>Processing and reporting test results</li>
                    <li>Coordinating care with your healthcare providers</li>
                    <li>Scheduling appointments and managing your account</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Administrative Purposes</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Processing payments and insurance claims</li>
                    <li>Maintaining medical records and quality assurance</li>
                    <li>Complying with legal and regulatory requirements</li>
                    <li>Improving our services and patient experience</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Communication</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Sending appointment reminders and test results</li>
                    <li>Providing health education and wellness information</li>
                    <li>Responding to inquiries and customer support</li>
                    <li>Sending important updates about our services</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Information Sharing */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Information Sharing and Disclosure</h2>

              <p className="text-muted-foreground mb-4">
                We do not sell, trade, or rent your personal information to third parties. We may share your information
                only in the following circumstances:
              </p>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Healthcare Providers</h3>
                  <p className="text-muted-foreground">
                    We share test results and relevant health information with your referring physicians and healthcare
                    providers involved in your care.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Legal Requirements</h3>
                  <p className="text-muted-foreground">
                    We may disclose information when required by law, court order, or to comply with legal processes and
                    regulatory requirements.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Business Associates</h3>
                  <p className="text-muted-foreground">
                    We may share information with trusted business partners who assist in providing our services,
                    subject to strict confidentiality agreements.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Emergency Situations</h3>
                  <p className="text-muted-foreground">
                    We may disclose information to prevent serious harm to you or others, or in emergency medical
                    situations.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Data Security */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Lock className="h-6 w-6 text-primary" />
                Data Security
              </h2>

              <p className="text-muted-foreground mb-4">
                We implement comprehensive security measures to protect your personal and health information:
              </p>

              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Encryption of data in transit and at rest</li>
                <li>Secure servers with restricted access controls</li>
                <li>Regular security audits and vulnerability assessments</li>
                <li>Employee training on privacy and security protocols</li>
                <li>Multi-factor authentication for system access</li>
                <li>Regular backup and disaster recovery procedures</li>
                <li>Compliance with industry security standards</li>
              </ul>
            </CardContent>
          </Card>

          {/* Your Rights */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Your Privacy Rights</h2>

              <p className="text-muted-foreground mb-4">
                You have the following rights regarding your personal and health information:
              </p>

              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>
                  <strong>Access:</strong> Request copies of your health information and medical records
                </li>
                <li>
                  <strong>Amendment:</strong> Request corrections to inaccurate or incomplete information
                </li>
                <li>
                  <strong>Restriction:</strong> Request limitations on how we use or disclose your information
                </li>
                <li>
                  <strong>Confidential Communication:</strong> Request communication through specific methods or
                  locations
                </li>
                <li>
                  <strong>Accounting:</strong> Request a list of disclosures we have made of your information
                </li>
                <li>
                  <strong>Complaint:</strong> File a complaint if you believe your privacy rights have been violated
                </li>
              </ul>

              <p className="text-muted-foreground mt-4">
                To exercise these rights, please contact our Privacy Officer using the information provided below.
              </p>
            </CardContent>
          </Card>

          {/* Cookies and Tracking */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Cookies and Website Tracking</h2>

              <p className="text-muted-foreground mb-4">
                Our website uses cookies and similar technologies to enhance your browsing experience:
              </p>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Essential Cookies</h3>
                  <p className="text-muted-foreground">
                    Required for website functionality, security, and to maintain your login session.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Analytics Cookies</h3>
                  <p className="text-muted-foreground">
                    Help us understand how visitors use our website to improve user experience.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Preference Cookies</h3>
                  <p className="text-muted-foreground">Remember your settings and preferences for future visits.</p>
                </div>
              </div>

              <p className="text-muted-foreground mt-4">
                You can control cookie settings through your browser preferences, though disabling certain cookies may
                affect website functionality.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <FileText className="h-6 w-6 text-primary" />
                Contact Us
              </h2>

              <p className="text-muted-foreground mb-4">
                If you have questions about this Privacy Policy or wish to exercise your privacy rights, please contact
                us:
              </p>

              <div className="space-y-2 text-muted-foreground">
                <p>
                  <strong>Privacy Officer</strong>
                </p>
                <p>PathLab Pro</p>
                <p>123 Medical Center Drive</p>
                <p>Mumbai, Maharashtra 400001</p>
                <p>Phone: +91 9876543210</p>
                <p>Email: privacy@pathlabpro.com</p>
              </div>

              <p className="text-muted-foreground mt-4">
                You also have the right to file a complaint with the appropriate regulatory authority if you believe
                your privacy rights have been violated.
              </p>
            </CardContent>
          </Card>

          {/* Updates */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Policy Updates</h2>

              <p className="text-muted-foreground">
                We may update this Privacy Policy from time to time to reflect changes in our practices, technology, or
                legal requirements. We will notify you of any material changes by posting the updated policy on our
                website and updating the "Last updated" date. Your continued use of our services after such changes
                constitutes acceptance of the updated policy.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
