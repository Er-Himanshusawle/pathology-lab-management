"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Microscope, ArrowLeft, FileText, Scale, AlertTriangle, Shield } from "lucide-react"

export default function TermsOfServicePage() {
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
            <Scale className="h-10 w-10 text-primary" />
            Terms of Service
          </h1>
          <p className="text-xl text-muted-foreground">Last updated: March 15, 2024</p>
        </div>

        <div className="space-y-8">
          {/* Introduction */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Agreement to Terms</h2>
              <p className="text-muted-foreground mb-4">
                These Terms of Service ("Terms") govern your use of PathLab Pro's website, services, and facilities. By
                accessing our website, scheduling appointments, or using our services, you agree to be bound by these
                Terms.
              </p>
              <p className="text-muted-foreground">
                If you do not agree with any part of these Terms, you may not access our services. These Terms apply to
                all visitors, users, patients, and others who access or use our services.
              </p>
            </CardContent>
          </Card>

          {/* Services Description */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <FileText className="h-6 w-6 text-primary" />
                Our Services
              </h2>

              <p className="text-muted-foreground mb-4">
                PathLab Pro provides diagnostic laboratory services including but not limited to:
              </p>

              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Blood tests and laboratory analysis</li>
                <li>Imaging services (X-ray, MRI, Ultrasound, CT scans)</li>
                <li>Pathology and histopathology services</li>
                <li>Home sample collection services</li>
                <li>Online patient portal and result delivery</li>
                <li>Health screening packages</li>
                <li>Consultation and advisory services</li>
              </ul>

              <p className="text-muted-foreground mt-4">
                All services are provided by qualified healthcare professionals and are subject to medical standards and
                regulations.
              </p>
            </CardContent>
          </Card>

          {/* User Responsibilities */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">User Responsibilities</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Account Information</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Provide accurate and complete information when creating an account</li>
                    <li>Keep your login credentials secure and confidential</li>
                    <li>Notify us immediately of any unauthorized account access</li>
                    <li>Update your information promptly when changes occur</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Appointment and Service Usage</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Arrive on time for scheduled appointments</li>
                    <li>Follow all preparation instructions for tests</li>
                    <li>Provide complete medical history and current medications</li>
                    <li>Bring required identification and insurance documentation</li>
                    <li>Notify us at least 24 hours in advance for cancellations</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Prohibited Activities</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Providing false or misleading information</li>
                    <li>Using our services for illegal purposes</li>
                    <li>Attempting to access unauthorized areas of our systems</li>
                    <li>Sharing your account credentials with others</li>
                    <li>Disrupting our services or interfering with other users</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Terms */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Payment Terms</h2>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Payment Requirements</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Payment is due at the time of service unless prior arrangements are made</li>
                    <li>We accept cash, credit/debit cards, UPI, and insurance coverage</li>
                    <li>Prices are subject to change with reasonable notice</li>
                    <li>Additional charges may apply for rush processing or special services</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Insurance and Billing</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Insurance coverage verification is the patient's responsibility</li>
                    <li>Co-pays and deductibles are due at time of service</li>
                    <li>We will bill your insurance as a courtesy, but you remain responsible for all charges</li>
                    <li>Unpaid balances may be subject to collection procedures</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Refund Policy</h3>
                  <p className="text-muted-foreground">
                    Refunds are considered on a case-by-case basis for services not rendered due to our error or
                    cancellation. Refund requests must be made within 30 days of the service date.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Medical Disclaimers */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <AlertTriangle className="h-6 w-6 text-yellow-500" />
                Medical Disclaimers
              </h2>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Professional Relationship</h3>
                  <p className="text-muted-foreground">
                    Our services are diagnostic in nature. We do not provide medical advice, diagnosis, or treatment.
                    All test results should be interpreted by qualified healthcare providers in the context of your
                    medical history and symptoms.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Test Limitations</h3>
                  <p className="text-muted-foreground">
                    No diagnostic test is 100% accurate. Test results may be affected by various factors including
                    sample quality, timing, medications, and individual patient factors. False positives and false
                    negatives can occur.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Emergency Situations</h3>
                  <p className="text-muted-foreground">
                    Our services are not intended for emergency medical situations. If you have a medical emergency,
                    call emergency services immediately or go to the nearest emergency room.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Privacy and Confidentiality */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Shield className="h-6 w-6 text-primary" />
                Privacy and Confidentiality
              </h2>

              <p className="text-muted-foreground mb-4">
                We are committed to protecting your privacy and maintaining the confidentiality of your health
                information in accordance with applicable laws and regulations, including HIPAA.
              </p>

              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Your health information will only be used for treatment, payment, and healthcare operations</li>
                <li>We will not disclose your information without your consent except as required by law</li>
                <li>You have rights regarding your health information as outlined in our Privacy Policy</li>
                <li>Our staff is trained in privacy and confidentiality requirements</li>
              </ul>

              <p className="text-muted-foreground mt-4">
                For detailed information about our privacy practices, please review our
                <Link href="/privacy" className="text-primary hover:underline ml-1">
                  Privacy Policy
                </Link>
                .
              </p>
            </CardContent>
          </Card>

          {/* Limitation of Liability */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Limitation of Liability</h2>

              <p className="text-muted-foreground mb-4">
                To the fullest extent permitted by law, PathLab Pro shall not be liable for any indirect, incidental,
                special, consequential, or punitive damages, including but not limited to:
              </p>

              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Loss of profits, data, or business opportunities</li>
                <li>Interruption of business or services</li>
                <li>Personal injury or property damage (except as required by law)</li>
                <li>Damages arising from third-party actions or system failures</li>
              </ul>

              <p className="text-muted-foreground mt-4">
                Our total liability for any claim shall not exceed the amount paid for the specific service giving rise
                to the claim.
              </p>
            </CardContent>
          </Card>

          {/* Intellectual Property */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Intellectual Property</h2>

              <p className="text-muted-foreground mb-4">
                All content on our website and in our materials, including text, graphics, logos, images, and software,
                is the property of PathLab Pro and is protected by copyright and other intellectual property laws.
              </p>

              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>You may not reproduce, distribute, or create derivative works without permission</li>
                <li>Limited use is permitted for personal, non-commercial purposes</li>
                <li>Trademarks and service marks remain the property of their respective owners</li>
                <li>Any feedback or suggestions you provide may be used without compensation</li>
              </ul>
            </CardContent>
          </Card>

          {/* Termination */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Termination</h2>

              <p className="text-muted-foreground mb-4">
                We reserve the right to terminate or suspend your access to our services at any time, with or without
                cause, including for violations of these Terms.
              </p>

              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>You may terminate your account at any time by contacting us</li>
                <li>Upon termination, your right to use our services ceases immediately</li>
                <li>We will retain your health information as required by law and regulation</li>
                <li>Provisions regarding liability, indemnification, and dispute resolution survive termination</li>
              </ul>
            </CardContent>
          </Card>

          {/* Governing Law */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Governing Law and Disputes</h2>

              <p className="text-muted-foreground mb-4">
                These Terms are governed by the laws of Maharashtra, India, without regard to conflict of law
                principles. Any disputes arising from these Terms or our services shall be resolved through:
              </p>

              <ol className="list-decimal list-inside text-muted-foreground space-y-2">
                <li>Good faith negotiation between the parties</li>
                <li>Mediation if negotiation fails</li>
                <li>Binding arbitration or court proceedings in Mumbai, Maharashtra</li>
              </ol>

              <p className="text-muted-foreground mt-4">
                You agree to waive any right to a jury trial and to participate in class action lawsuits.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Contact Information</h2>

              <p className="text-muted-foreground mb-4">
                If you have questions about these Terms of Service, please contact us:
              </p>

              <div className="space-y-2 text-muted-foreground">
                <p>
                  <strong>PathLab Pro Legal Department</strong>
                </p>
                <p>123 Medical Center Drive</p>
                <p>Mumbai, Maharashtra 400001</p>
                <p>Phone: +91 9876543210</p>
                <p>Email: legal@pathlabpro.com</p>
              </div>
            </CardContent>
          </Card>

          {/* Changes to Terms */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Changes to Terms</h2>

              <p className="text-muted-foreground">
                We reserve the right to modify these Terms at any time. Changes will be effective immediately upon
                posting on our website. Your continued use of our services after changes are posted constitutes
                acceptance of the modified Terms. We encourage you to review these Terms periodically for updates.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
