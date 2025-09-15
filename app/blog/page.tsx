"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { Microscope, ArrowLeft, Search, Calendar, User, ArrowRight } from "lucide-react"
import { useState } from "react"

const blogPosts = [
  {
    id: "1",
    title: "Understanding Blood Test Results: A Complete Guide",
    excerpt:
      "Learn how to interpret your blood test results and understand what different values mean for your health.",
    content:
      "Blood tests are one of the most common diagnostic tools used in medicine. Understanding your results can help you take better control of your health...",
    author: "Dr. Sarah Wilson",
    date: "2024-03-15",
    category: "Health Education",
    readTime: "5 min read",
    image: "/placeholder.svg?height=200&width=400&text=Blood+Test+Guide",
  },
  {
    id: "2",
    title: "The Importance of Regular Health Checkups",
    excerpt: "Discover why routine health screenings are crucial for early detection and prevention of diseases.",
    content: "Regular health checkups are essential for maintaining good health and catching potential issues early...",
    author: "Dr. Rajesh Kumar",
    date: "2024-03-10",
    category: "Preventive Care",
    readTime: "4 min read",
    image: "/placeholder.svg?height=200&width=400&text=Health+Checkup",
  },
  {
    id: "3",
    title: "New Advanced MRI Technology Now Available",
    excerpt: "PathLab Pro introduces state-of-the-art MRI equipment for more accurate and faster imaging results.",
    content:
      "We're excited to announce the installation of our new advanced MRI system, which offers improved image quality...",
    author: "PathLab Pro Team",
    date: "2024-03-05",
    category: "Technology",
    readTime: "3 min read",
    image: "/placeholder.svg?height=200&width=400&text=MRI+Technology",
  },
  {
    id: "4",
    title: "COVID-19 Testing: What You Need to Know",
    excerpt: "Comprehensive guide to different types of COVID-19 tests and when to get tested.",
    content:
      "With various COVID-19 tests available, it's important to understand which test is right for your situation...",
    author: "Dr. Meera Patel",
    date: "2024-02-28",
    category: "Public Health",
    readTime: "6 min read",
    image: "/placeholder.svg?height=200&width=400&text=COVID+Testing",
  },
  {
    id: "5",
    title: "Heart Health: Key Tests and Indicators",
    excerpt: "Learn about essential cardiac tests and what they reveal about your cardiovascular health.",
    content:
      "Your heart health is crucial for overall well-being. Regular cardiac testing can help identify risks early...",
    author: "Dr. Amit Sharma",
    date: "2024-02-20",
    category: "Cardiology",
    readTime: "7 min read",
    image: "/placeholder.svg?height=200&width=400&text=Heart+Health",
  },
  {
    id: "6",
    title: "Women's Health: Essential Screening Tests",
    excerpt: "A comprehensive guide to important health screenings every woman should consider.",
    content: "Women have unique health needs that require specific screening tests at different life stages...",
    author: "Dr. Priya Gupta",
    date: "2024-02-15",
    category: "Women's Health",
    readTime: "8 min read",
    image: "/placeholder.svg?height=200&width=400&text=Women+Health",
  },
]

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Get unique categories
  const categories = Array.from(new Set(blogPosts.map((post) => post.category)))

  // Filter posts
  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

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
          <h1 className="text-4xl font-bold text-foreground mb-4">Health Blog & News</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Stay informed with the latest health insights, medical advances, and expert advice from our team of
            healthcare professionals.
          </p>
        </div>

        {/* Search and Filter */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={selectedCategory === "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory("all")}
                >
                  All Articles
                </Button>
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Featured Article */}
        {filteredPosts.length > 0 && (
          <Card className="mb-12 overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="aspect-video lg:aspect-auto">
                <img
                  src={filteredPosts[0].image || "/placeholder.svg"}
                  alt={filteredPosts[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                <Badge variant="secondary" className="mb-4">
                  Featured Article
                </Badge>
                <h2 className="text-2xl font-bold text-foreground mb-4">{filteredPosts[0].title}</h2>
                <p className="text-muted-foreground mb-6">{filteredPosts[0].excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{filteredPosts[0].author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(filteredPosts[0].date).toLocaleDateString()}</span>
                  </div>
                  <span>{filteredPosts[0].readTime}</span>
                </div>
                <Button>
                  Read Full Article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Articles Grid */}
        {filteredPosts.length > 1 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(1).map((post) => (
              <Card key={post.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                <div className="aspect-video">
                  <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-full object-cover" />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{post.category}</Badge>
                    <span className="text-xs text-muted-foreground">{post.readTime}</span>
                  </div>
                  <CardTitle className="text-lg line-clamp-2">{post.title}</CardTitle>
                  <CardDescription className="line-clamp-3">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      Read More
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredPosts.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-12">
                <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No articles found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
              </div>
            </CardContent>
          </Card>
        ) : null}

        {/* Newsletter Signup */}
        <Card className="mt-16 bg-primary/5">
          <CardContent className="pt-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">Stay Updated</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Subscribe to our newsletter to receive the latest health tips, medical insights, and updates from
                PathLab Pro directly in your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input placeholder="Enter your email address" type="email" className="flex-1" />
                <Button>Subscribe</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
