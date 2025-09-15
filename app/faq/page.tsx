"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Link from "next/link"
import { Microscope, ArrowLeft, Search, HelpCircle } from "lucide-react"
import { useState } from "react"

const faqData = [
  {
    category: "General Information",
    questions: [
      {
        question: "What are your operating hours?",
        answer:
          "We are open Monday to Friday from 7:00 AM to 8:00 PM, Saturday from 8:00 AM to 6:00 PM, and Sunday from 9:00 AM to 4:00 PM. Emergency services are available 24/7.",
      },
      {
        question: "Do I need an appointment for tests?",
        answer:
          "While walk-ins are welcome, we recommend booking an appointment to avoid waiting times. You can book online through our patient portal or call us directly.",
      },
      {
        question: "How long does it take to get test results?",
        answer:
          "Most routine blood tests are available within 24 hours. Imaging results like X-rays are typically ready within 2-3 hours, while specialized tests may take 2-3 days. Emergency results are prioritized and available within hours.",
      },
      {
        question: "Do you accept insurance?",
        answer:
          "Yes, we accept most major insurance plans. Please bring your insurance card and a valid ID. We recommend checking with your insurance provider about coverage for specific tests.",
      },
    ],
  },
  {
    category: "Test Preparation",
    questions: [
      {
        question: "Do I need to fast before blood tests?",
        answer:
          "Fasting requirements depend on the specific tests ordered. Common tests requiring fasting include lipid profiles (12 hours), glucose tests (8-12 hours), and comprehensive metabolic panels. We'll inform you of any preparation requirements when you book.",
      },
      {
        question: "What should I bring to my appointment?",
        answer:
          "Please bring a valid photo ID, insurance card (if applicable), doctor's prescription or test order, and a list of current medications. Arrive 15 minutes early for check-in.",
      },
      {
        question: "Can I take my medications before tests?",
        answer:
          "Generally, yes, unless specifically instructed otherwise. Some tests may require stopping certain medications temporarily. Always consult with your doctor and inform our staff about all medications you're taking.",
      },
      {
        question: "What should I wear for imaging tests?",
        answer:
          "Wear comfortable, loose-fitting clothing without metal objects. For MRI scans, avoid clothing with metal zippers, buttons, or underwire bras. We provide gowns when necessary.",
      },
    ],
  },
  {
    category: "Results and Reports",
    questions: [
      {
        question: "How will I receive my test results?",
        answer:
          "Results are available through our secure patient portal, where you can download PDF reports. We also send email notifications when results are ready. Physical copies can be collected from our lab.",
      },
      {
        question: "Can I get my results over the phone?",
        answer:
          "For privacy and security reasons, we don't provide detailed results over the phone. However, we can confirm if results are ready for pickup or viewing in your patient portal.",
      },
      {
        question: "What if my results are abnormal?",
        answer:
          "Abnormal results are flagged and communicated to your referring physician immediately. We recommend discussing all results with your doctor, who can explain their significance and recommend next steps.",
      },
      {
        question: "How long are my results stored?",
        answer:
          "We maintain your test results for 7 years as per medical record retention requirements. You can access your historical results through your patient portal at any time during this period.",
      },
    ],
  },
  {
    category: "Billing and Payment",
    questions: [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept cash, credit/debit cards, UPI payments, and most insurance plans. Payment is typically required at the time of service unless you have insurance coverage.",
      },
      {
        question: "Can I get a cost estimate before my tests?",
        answer:
          "Yes, we provide cost estimates for all tests. Prices are listed on our website, and our staff can provide detailed estimates including any insurance coverage calculations.",
      },
      {
        question: "Do you offer payment plans?",
        answer:
          "For expensive procedures, we may offer payment arrangements on a case-by-case basis. Please speak with our billing department to discuss available options.",
      },
      {
        question: "Will I receive a detailed bill?",
        answer:
          "Yes, you'll receive an itemized bill showing all tests performed, costs, insurance payments (if applicable), and your responsibility. Bills are available both in print and through your patient portal.",
      },
    ],
  },
  {
    category: "Technology and Safety",
    questions: [
      {
        question: "Is your equipment regularly calibrated and maintained?",
        answer:
          "Yes, all our equipment undergoes regular calibration and maintenance according to manufacturer specifications and regulatory requirements. We maintain NABL accreditation ensuring the highest quality standards.",
      },
      {
        question: "How do you ensure patient safety during procedures?",
        answer:
          "We follow strict safety protocols, use sterile equipment, and our staff is trained in infection control. All procedures are performed by qualified technicians under physician supervision.",
      },
      {
        question: "Is my personal information secure?",
        answer:
          "We maintain strict confidentiality and use secure systems to protect your health information. Our patient portal uses encryption, and we comply with all privacy regulations.",
      },
      {
        question: "What COVID-19 safety measures do you have?",
        answer:
          "We follow all recommended COVID-19 safety protocols including sanitization, social distancing, mask requirements, and health screening. Appointments are spaced to minimize contact between patients.",
      },
    ],
  },
]

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState("")

  // Filter FAQ items based on search
  const filteredFAQ = faqData
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (item) =>
          item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.answer.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    }))
    .filter((category) => category.questions.length > 0)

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
          <h1 className="text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-muted-foreground">
            Find answers to common questions about our services, procedures, and policies.
          </p>
        </div>

        {/* Search */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search frequently asked questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* FAQ Content */}
        {filteredFAQ.length > 0 ? (
          <div className="space-y-8">
            {filteredFAQ.map((category, categoryIndex) => (
              <Card key={categoryIndex}>
                <CardContent className="pt-6">
                  <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <HelpCircle className="h-6 w-6 text-primary" />
                    {category.category}
                  </h2>
                  <Accordion type="single" collapsible className="space-y-2">
                    {category.questions.map((item, questionIndex) => (
                      <AccordionItem
                        key={questionIndex}
                        value={`${categoryIndex}-${questionIndex}`}
                        className="border border-border rounded-lg px-4"
                      >
                        <AccordionTrigger className="text-left hover:no-underline">{item.question}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground pt-2 pb-4">{item.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-12">
                <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No questions found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your search terms or browse all categories above.
                </p>
                <Button variant="outline" onClick={() => setSearchTerm("")}>
                  Show All Questions
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Contact CTA */}
        <Card className="mt-12 bg-primary/5">
          <CardContent className="pt-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">Still Have Questions?</h3>
              <p className="text-muted-foreground mb-6">
                Can't find what you're looking for? Our support team is here to help you with any questions or concerns.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button>Contact Support</Button>
                </Link>
                <Button variant="outline">Call: +91 9876543210</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
