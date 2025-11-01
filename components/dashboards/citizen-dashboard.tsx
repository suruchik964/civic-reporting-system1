"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Navigation } from "@/components/layout/navigation"
import { ReportSubmissionModal } from "@/components/reports/report-submission-modal"
import { CommunityFeed } from "@/components/community/community-feed"
import { AchievementSystem } from "@/components/gamification/achievement-system"
import { Leaderboard } from "@/components/gamification/leaderboard"
import { useAuth } from "@/contexts/auth-context"
import { useReports } from "@/hooks/use-reports"
import {
  Plus,
  Trophy,
  Star,
  Clock,
  CheckCircle,
  MapPin,
  Camera,
  MessageSquare,
  ThumbsUp,
  Zap,
  Target,
  Award,
  FileText,
} from "lucide-react"

export function CitizenDashboard() {
  const [activeSection, setActiveSection] = useState("dashboard")
  const [isReportModalOpen, setIsReportModalOpen] = useState(false)
  const [leaderboardTimeframe, setLeaderboardTimeframe] = useState<"weekly" | "monthly" | "allTime">("monthly")

  const { user } = useAuth()
  const { getUserReports } = useReports()
  const userReports = getUserReports()

  const userStats = {
    civicPoints: user?.civicPoints || 0,
    reportsSubmitted: userReports.length,
    issuesResolved: userReports.filter((r) => r.status === "resolved").length,
    currentBadge: user?.badges?.[0] || "New Citizen",
    nextBadge: "Community Champion", // TODO: Calculate based on actual achievement system
    progressToNext: Math.min(userReports.length * 25, 100), // TODO: Calculate based on actual progress
    rank: 0, // TODO: Calculate from backend leaderboard data
    totalUsers: 0, // TODO: Get from backend
    upvotesReceived: userReports.reduce((sum, r) => sum + (r.upvotes || 0), 0),
    commentsReceived: userReports.reduce((sum, r) => sum + (r.comments?.length || 0), 0),
    streakDays: 0, // TODO: Calculate from backend based on submission dates
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "submitted":
        return "bg-blue-500"
      case "acknowledged":
        return "bg-yellow-500"
      case "in-progress":
        return "bg-orange-500"
      case "resolved":
        return "bg-accent"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "submitted":
        return "Submitted"
      case "acknowledged":
        return "Acknowledged"
      case "in-progress":
        return "In Progress"
      case "resolved":
        return "Resolved"
      default:
        return "Unknown"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-50"
      case "medium":
        return "text-yellow-600 bg-yellow-50"
      case "low":
        return "text-green-600 bg-green-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  const renderDashboardContent = () => {
    switch (activeSection) {
      case "report":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Submit New Report</h2>
              <Button onClick={() => setIsReportModalOpen(true)} className="bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                New Report
              </Button>
            </div>
            <Card>
              <CardContent className="p-8 text-center">
                <Camera className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Report a Civic Issue</h3>
                <p className="text-muted-foreground mb-6">
                  Help improve your community by reporting issues like potholes, broken streetlights, or graffiti.
                </p>
                <Button onClick={() => setIsReportModalOpen(true)} size="lg" className="bg-primary hover:bg-primary/90">
                  Start Report
                </Button>
              </CardContent>
            </Card>
          </div>
        )

      case "map":
        return <CommunityFeed />

      case "achievements":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Your Achievements</h2>
                <p className="text-muted-foreground">Track your civic impact and unlock rewards</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">{userStats.civicPoints}</div>
                  <div className="text-sm text-muted-foreground">Total Points</div>
                </div>
                <Trophy className="w-10 h-10 text-primary" />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Target className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-primary">{userStats.reportsSubmitted}</div>
                  <div className="text-sm text-muted-foreground">Reports Submitted</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <CheckCircle className="w-8 h-8 text-accent mx-auto mb-2" />
                  <div className="text-2xl font-bold text-accent">{userStats.issuesResolved}</div>
                  <div className="text-sm text-muted-foreground">Issues Resolved</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Zap className="w-8 h-8 text-secondary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-secondary">{userStats.streakDays || "0"}</div>
                  <div className="text-sm text-muted-foreground">Day Streak</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Award className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-yellow-600">
                    {userStats.rank > 0 ? `#${userStats.rank}` : "Unranked"}
                  </div>
                  <div className="text-sm text-muted-foreground">Community Rank</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  Badge Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Current: {userStats.currentBadge}</div>
                    <div className="text-sm text-muted-foreground">Next: {userStats.nextBadge}</div>
                  </div>
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                    <Star className="w-3 h-3 mr-1" />
                    Active
                  </Badge>
                </div>
                <Progress value={userStats.progressToNext} className="h-3" />
                <div className="text-sm text-muted-foreground">
                  {userStats.progressToNext}% complete - Submit more reports to unlock!
                </div>
              </CardContent>
            </Card>

            <AchievementSystem userStats={userStats} />
          </div>
        )

      case "leaderboard":
        return <Leaderboard timeframe={leaderboardTimeframe} onTimeframeChange={setLeaderboardTimeframe} />

      default:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Welcome back, {user?.name?.split(" ")[0] || "Citizen"}!</h2>
                <p className="text-muted-foreground">Track your reports and community impact</p>
              </div>
              <Button onClick={() => setIsReportModalOpen(true)} className="bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                Report Issue
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="border-l-4 border-l-primary bg-gradient-to-br from-primary/5 to-transparent">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-primary">{userStats.civicPoints}</div>
                      <div className="text-sm text-muted-foreground">Civic Points</div>
                      {userStats.civicPoints > 0 && (
                        <div className="flex items-center gap-1 mt-1 text-xs text-green-600">
                          <Trophy className="w-3 h-3" />
                          Earned from reports
                        </div>
                      )}
                    </div>
                    <Trophy className="w-8 h-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-secondary bg-gradient-to-br from-secondary/5 to-transparent">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-secondary">
                        {userStats.rank > 0 ? `#${userStats.rank}` : "Unranked"}
                      </div>
                      <div className="text-sm text-muted-foreground">Community Rank</div>
                      {userStats.rank > 0 && (
                        <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                          <Award className="w-3 h-3" />
                          Keep reporting!
                        </div>
                      )}
                    </div>
                    <Award className="w-8 h-8 text-secondary" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-accent bg-gradient-to-br from-accent/5 to-transparent">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-accent">{userStats.issuesResolved}</div>
                      <div className="text-sm text-muted-foreground">Issues Resolved</div>
                      {userStats.issuesResolved > 0 && (
                        <div className="flex items-center gap-1 mt-1 text-xs text-accent">
                          <CheckCircle className="w-3 h-3" />
                          Real impact!
                        </div>
                      )}
                    </div>
                    <CheckCircle className="w-8 h-8 text-accent" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-yellow-500 bg-gradient-to-br from-yellow-50 to-transparent">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-yellow-600">{userStats.streakDays || "0"}</div>
                      <div className="text-sm text-muted-foreground">Day Streak</div>
                      {userStats.streakDays > 0 && (
                        <div className="flex items-center gap-1 mt-1 text-xs text-yellow-600">
                          <Zap className="w-3 h-3" />
                          Keep it up!
                        </div>
                      )}
                    </div>
                    <Zap className="w-8 h-8 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500" />
                    Current Badge
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Trophy className="w-8 h-8 text-yellow-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{userStats.currentBadge}</h3>
                      <p className="text-sm text-muted-foreground">
                        {userStats.reportsSubmitted > 0
                          ? `Earned for submitting ${userStats.reportsSubmitted} report${userStats.reportsSubmitted > 1 ? "s" : ""}`
                          : "Submit your first report to earn badges!"}
                      </p>
                      <Badge variant="secondary" className="mt-2 bg-yellow-100 text-yellow-800">
                        <Star className="w-3 h-3 mr-1" />
                        Active Badge
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    Next Goal
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{userStats.nextBadge}</span>
                      <span className="text-sm text-muted-foreground">{userStats.progressToNext}%</span>
                    </div>
                    <Progress value={userStats.progressToNext} className="h-3" />
                    <p className="text-sm text-muted-foreground">
                      Submit more reports to unlock this badge and earn points!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>My Recent Reports</CardTitle>
                <CardDescription>Track the status of your submitted issues</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userReports.length > 0 ? (
                    userReports.slice(0, 5).map((report) => (
                      <div
                        key={report.id}
                        className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        {report.images.length > 0 && (
                          <img
                            src={report.images[0] || "/placeholder.svg"}
                            alt={report.title}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium truncate">{report.title}</h4>
                            <Badge variant="outline" className={getPriorityColor(report.priority)}>
                              {report.priority}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {report.location.address}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {report.submittedAt.toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 mt-2 text-sm">
                            <span className="flex items-center gap-1 text-muted-foreground">
                              <ThumbsUp className="w-3 h-3" />
                              {report.upvotes || 0}
                            </span>
                            <span className="flex items-center gap-1 text-muted-foreground">
                              <MessageSquare className="w-3 h-3" />
                              {report.comments?.length || 0}
                            </span>
                            {report.status === "resolved" && (
                              <Badge variant="outline" className="text-accent bg-accent/10">
                                +50 points earned
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(report.status)}`} />
                          <span className="text-sm font-medium">{getStatusText(report.status)}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No reports submitted yet</p>
                      <p className="text-sm">Submit your first report to get started!</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation userType="citizen" activeSection={activeSection} onSectionChange={setActiveSection} />

      <div className="md:ml-64 p-6">{renderDashboardContent()}</div>

      <ReportSubmissionModal isOpen={isReportModalOpen} onClose={() => setIsReportModalOpen(false)} />
    </div>
  )
}
