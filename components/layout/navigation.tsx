"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Home, FileText, MapPin, Trophy, Users, Settings, BarChart3, Bell, Menu, X, Award } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/contexts/auth-context"
import { UserSettings } from "@/components/layout/user-settings"

interface NavigationProps {
  userType: "citizen" | "staff" | "admin"
  activeSection?: string
  onSectionChange?: (section: string) => void
}

export function Navigation({ userType, activeSection, onSectionChange }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const { user } = useAuth()

  const getNavigationItems = () => {
    switch (userType) {
      case "citizen":
        return [
          { id: "dashboard", label: "Dashboard", icon: Home },
          { id: "report", label: "Report Issue", icon: FileText },
          { id: "map", label: "Community Map", icon: MapPin },
          { id: "achievements", label: "Achievements", icon: Trophy },
          { id: "leaderboard", label: "Leaderboard", icon: Award },
        ]
      case "staff":
        return [
          { id: "dashboard", label: "Dashboard", icon: Home },
          { id: "reports", label: "Reports Queue", icon: FileText },
          { id: "map", label: "Area Map", icon: MapPin },
          { id: "team", label: "Team", icon: Users },
        ]
      case "admin":
        return [
          { id: "overview", label: "Overview", icon: BarChart3 },
          { id: "analytics", label: "Analytics", icon: BarChart3 },
          { id: "departments", label: "Departments", icon: Users },
          { id: "communications", label: "Communications", icon: Bell },
        ]
      default:
        return []
    }
  }

  const navigationItems = getNavigationItems()

  const getUserTypeColor = () => {
    switch (userType) {
      case "citizen":
        return "text-primary bg-primary/10 border-primary/20"
      case "staff":
        return "text-secondary bg-secondary/10 border-secondary/20"
      case "admin":
        return "text-gray-800 bg-accent/10 border-accent/20"
      default:
        return "text-foreground bg-muted border-border"
    }
  }

  const getUserInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="bg-background/80 backdrop-blur-sm"
        >
          {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
      </div>

      {/* Navigation Sidebar */}
      <nav
        className={cn(
          "fixed left-0 top-0 h-full w-64 bg-sidebar border-r border-sidebar-border z-40 transform transition-transform duration-300 ease-in-out",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        )}
      >
        <div className="p-6">
          {/* Logo & User Type */}
          <div className="mb-8">
            <h1 className="text-xl font-bold text-sidebar-foreground">CivicConnect</h1>
            <Badge variant="outline" className={cn("mt-2", getUserTypeColor())}>
              {userType.charAt(0).toUpperCase() + userType.slice(1)}
            </Badge>
          </div>

          {/* Navigation Items */}
          <div className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id

              return (
                <Button
                  key={item.id}
                  variant={isActive ? "default" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3",
                    isActive && "bg-sidebar-primary text-sidebar-primary-foreground",
                  )}
                  onClick={() => {
                    onSectionChange?.(item.id)
                    setIsMobileMenuOpen(false)
                  }}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Button>
              )
            })}
          </div>
        </div>

        {/* User Profile Section */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-sidebar-border">
          <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="text-xs font-semibold">
                {user ? getUserInitials(user.name) : "U"}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">{user?.name || "Guest User"}</p>
              <p className="text-xs text-muted-foreground capitalize">{userType} Account</p>
            </div>
            <Button variant="ghost" size="icon" className="w-8 h-8" onClick={() => setIsSettingsOpen(true)}>
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-black/50 z-30" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      {isSettingsOpen && <UserSettings onClose={() => setIsSettingsOpen(false)} />}
    </>
  )
}
