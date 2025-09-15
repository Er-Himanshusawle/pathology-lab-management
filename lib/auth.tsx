"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { User } from "./data"

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem("pathlab_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock authentication - in real app, this would be an API call
    const mockUsers = [
      {
        id: "1",
        email: "john.doe@email.com",
        name: "John Doe",
        phone: "+91 9876543210",
        role: "patient" as const,
        createdAt: "2024-01-15T10:00:00Z",
      },
      {
        id: "2",
        email: "admin@pathlab.com",
        name: "Dr. Sarah Wilson",
        phone: "+91 9876543211",
        role: "admin" as const,
        createdAt: "2024-01-01T10:00:00Z",
      },
      {
        id: "3",
        email: "jane.smith@email.com",
        name: "Jane Smith",
        phone: "+91 9876543212",
        role: "patient" as const,
        createdAt: "2024-02-10T10:00:00Z",
      },
    ]

    const foundUser = mockUsers.find((u) => u.email === email)

    if (foundUser && password === "password123") {
      setUser(foundUser)
      localStorage.setItem("pathlab_user", JSON.stringify(foundUser))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("pathlab_user")
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
