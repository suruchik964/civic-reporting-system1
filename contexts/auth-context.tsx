"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface User {
  id: string
  name: string
  email: string
  phone: string
  userType: "citizen" | "staff" | "admin"
  // Citizen specific
  city?: string
  civicPoints?: number
  badges?: string[]
  // Staff/Admin specific
  employeeId?: string
  department?: string
}

interface AuthContextType {
  user: User | null
  login: (credentials: LoginCredentials) => Promise<boolean>
  register: (userData: RegisterData) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

interface LoginCredentials {
  email: string
  password: string
  userType: "citizen" | "staff" | "admin"
}

interface RegisterData {
  name: string
  email: string
  password: string
  phone: string
  userType: "citizen" | "staff" | "admin"
  city?: string
  employeeId?: string
  department?: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem("civic_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    setIsLoading(true)

    // TODO: Replace with actual API call to backend
    // const response = await fetch('/api/auth/login', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(credentials)
    // })
    // const userData = await response.json()

    // Simulate API call - replace with actual backend integration
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // For now, return false to indicate login failed without backend
    // When backend is connected, this will authenticate against real user data
    setIsLoading(false)
    return false // Return false until backend is connected
  }

  const register = async (userData: RegisterData): Promise<boolean> => {
    setIsLoading(true)

    // TODO: Replace with actual API call to backend
    // const response = await fetch('/api/auth/register', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(userData)
    // })
    // const newUser = await response.json()

    // Simulate API call - replace with actual backend integration
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Create user with actual form data (no hardcoded values)
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9), // TODO: Replace with backend-generated ID
      name: userData.name, // Use actual name from form
      email: userData.email,
      phone: userData.phone,
      userType: userData.userType,
      ...(userData.userType === "citizen" && {
        city: userData.city, // Use actual city from form
        civicPoints: 0, // Start with 0 points
        badges: [], // Start with no badges
      }),
      ...(userData.userType !== "citizen" && {
        employeeId: userData.employeeId, // Use actual employee ID from form
        department: userData.department, // Use actual department from form
      }),
    }

    setUser(newUser)
    localStorage.setItem("civic_user", JSON.stringify(newUser))
    setIsLoading(false)
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("civic_user")
    localStorage.removeItem("civic_reports") // Clear reports on logout
  }

  return <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
