import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { AuthProviderWrapper } from "@/components/auth-provider"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "PathLab Pro - Professional Diagnostic Services",
  description: "Advanced pathology lab management system with patient portal and comprehensive diagnostic services",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {/* Wrapped children with auth provider and Suspense boundary */}
        <Suspense fallback={<div>Loading...</div>}>
          <AuthProviderWrapper>{children}</AuthProviderWrapper>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
