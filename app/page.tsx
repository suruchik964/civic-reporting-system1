"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Camera, Users, BarChart3, Settings, Bell } from "lucide-react"
import { CitizenDashboard } from "@/components/dashboards/citizen-dashboard"
import { StaffDashboard } from "@/components/dashboards/staff-dashboard"
import { AdminDashboard } from "@/components/dashboards/admin-dashboard"
import { AuthForms } from "@/components/auth/auth-forms"
import { useAuth } from "@/contexts/auth-context"

export default function HomePage() {
  const { user } = useAuth()
  const [selectedUserType, setSelectedUserType] = useState<"citizen" | "staff" | "admin" | null>(null)

  if (user) {
    switch (user.userType) {
      case "citizen":
        return <CitizenDashboard />
      case "staff":
        return <StaffDashboard />
      case "admin":
        return <AdminDashboard />
    }
  }

  if (selectedUserType) {
    return <AuthForms userType={selectedUserType} onBack={() => setSelectedUserType(null)} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/5 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center space-y-8">
        {/* Hero Section */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-balance text-primary">CivicConnect</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Empowering communities through seamless civic reporting and transparent governance
          </p>
        </div>

        {/* User Type Selection */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <Card
            className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105 border-2 hover:border-primary/50"
            onClick={() => setSelectedUserType("citizen")}
          >
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-xl">Citizen Portal</CardTitle>
              <CardDescription>Report issues, track progress, and earn civic points</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Camera className="w-4 h-4" />
                  Submit reports with photos
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  GPS location tracking
                </li>
                <li className="flex items-center gap-2">
                  <Badge className="w-4 h-4" />
                  Gamified engagement
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105 border-2 hover:border-secondary/50"
            onClick={() => setSelectedUserType("staff")}
          >
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8 text-secondary" />
              </div>
              <CardTitle className="text-xl">Municipal Staff</CardTitle>
              <CardDescription>Manage department reports and coordinate responses</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  Department-specific dashboard
                </li>
                <li className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Assignment & communication
                </li>
                <li className="flex items-center gap-2">
                  <Camera className="w-4 h-4" />
                  Before & after showcase
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105 border-2 hover:border-accent/50"
            onClick={() => setSelectedUserType("admin")}
          >
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-accent" />
              </div>
              <CardTitle className="text-xl">City Administrator</CardTitle>
              <CardDescription>Analytics, insights, and city-wide management</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Predictive analytics
                </li>
                <li className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Performance monitoring
                </li>
                <li className="flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  Mass communication
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="pt-8">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Get Started
          </Button>
        </div>
      </div>
    </div>
  )
}
