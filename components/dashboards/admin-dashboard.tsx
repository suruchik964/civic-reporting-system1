"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Navigation } from "@/components/layout/navigation"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { InteractiveMap } from "@/components/maps/interactive-map"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts"
import {
  ArrowLeft,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  CheckCircle,
  AlertTriangle,
  MapPin,
  Send,
  Megaphone,
  Calendar,
  Filter,
  Download,
  Eye,
} from "lucide-react"

interface AdminDashboardProps {
  onBack: () => void
}

// Mock data for analytics
const departmentPerformance = [
  { department: "Public Works", resolved: 45, pending: 12, avgTime: 2.3, efficiency: 89 },
  { department: "Utilities", resolved: 32, pending: 8, avgTime: 1.8, efficiency: 94 },
  { department: "Parks & Rec", resolved: 28, pending: 15, avgTime: 3.1, efficiency: 76 },
  { department: "Transportation", resolved: 38, pending: 9, avgTime: 2.1, efficiency: 91 },
  { department: "Sanitation", resolved: 52, pending: 6, avgTime: 1.5, efficiency: 96 },
]

const monthlyTrends = [
  { month: "Jul", reports: 145, resolved: 132, avgTime: 2.1 },
  { month: "Aug", reports: 167, resolved: 154, avgTime: 2.3 },
  { month: "Sep", reports: 189, resolved: 171, avgTime: 2.0 },
  { month: "Oct", reports: 203, resolved: 195, avgTime: 1.9 },
  { month: "Nov", reports: 178, resolved: 169, avgTime: 2.2 },
  { month: "Dec", reports: 156, resolved: 148, avgTime: 2.4 },
  { month: "Jan", reports: 234, resolved: 218, avgTime: 1.8 },
]

const issueCategories = [
  { name: "Potholes", value: 35, color: "#1E90FF" },
  { name: "Streetlights", value: 22, color: "#FF7F50" },
  { name: "Graffiti", value: 18, color: "#3CB371" },
  { name: "Sidewalks", value: 15, color: "#FFD700" },
  { name: "Other", value: 10, color: "#FF6347" },
]

const predictiveHotspots = [
  { area: "Downtown District", riskScore: 8.7, predictedIssues: 23, trend: "increasing" },
  { area: "Residential North", riskScore: 6.2, predictedIssues: 15, trend: "stable" },
  { area: "Industrial Zone", riskScore: 7.9, predictedIssues: 19, trend: "increasing" },
  { area: "Suburban East", riskScore: 4.1, predictedIssues: 8, trend: "decreasing" },
  { area: "Commercial West", riskScore: 5.8, predictedIssues: 12, trend: "stable" },
]

const recentAlerts = [
  {
    id: "1",
    title: "Water Main Break - Downtown",
    type: "emergency",
    timestamp: "2024-01-16T14:30:00Z",
    affected: "~500 residents",
    status: "active",
  },
  {
    id: "2",
    title: "Road Closure - Main Street Construction",
    type: "maintenance",
    timestamp: "2024-01-15T08:00:00Z",
    affected: "Traffic rerouted",
    status: "scheduled",
  },
  {
    id: "3",
    title: "Power Outage - Residential District",
    type: "utility",
    timestamp: "2024-01-14T19:45:00Z",
    affected: "~200 homes",
    status: "resolved",
  },
]

export function AdminDashboard({ onBack }: AdminDashboardProps) {
  const [activeSection, setActiveSection] = useState("overview")
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false)
  const [alertMessage, setAlertMessage] = useState("")
  const [alertType, setAlertType] = useState("info")
  const [selectedTimeRange, setSelectedTimeRange] = useState("30d")

  const totalReports = departmentPerformance.reduce((sum, dept) => sum + dept.resolved + dept.pending, 0)
  const totalResolved = departmentPerformance.reduce((sum, dept) => sum + dept.resolved, 0)
  const totalPending = departmentPerformance.reduce((sum, dept) => sum + dept.pending, 0)
  const avgResolutionTime = (
    departmentPerformance.reduce((sum, dept) => sum + dept.avgTime * dept.resolved, 0) / totalResolved
  ).toFixed(1)

  const getAlertTypeColor = (type: string) => {
    switch (type) {
      case "emergency":
        return "bg-red-100 text-red-800 border-red-200"
      case "maintenance":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "utility":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-red-500"
      case "scheduled":
        return "bg-yellow-500"
      case "resolved":
        return "bg-accent"
      default:
        return "bg-gray-500"
    }
  }

  const renderDashboardContent = () => {
    switch (activeSection) {
      case "analytics":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Advanced Analytics</h2>
                <p className="text-muted-foreground">Deep insights and predictive analysis</p>
              </div>
              <div className="flex items-center gap-2">
                <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7d">7 Days</SelectItem>
                    <SelectItem value="30d">30 Days</SelectItem>
                    <SelectItem value="90d">90 Days</SelectItem>
                    <SelectItem value="1y">1 Year</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            {/* City-wide Heatmap */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  City-wide Issue Heatmap
                </CardTitle>
                <CardDescription>Real-time visualization of all reported issues across departments</CardDescription>
              </CardHeader>
              <CardContent>
                <InteractiveMap
                  reports={[
                    ...departmentPerformance.flatMap((dept, deptIndex) =>
                      Array.from({ length: dept.resolved + dept.pending }, (_, i) => ({
                        id: `${dept.department}-${i}`,
                        title: `${dept.department} Issue ${i + 1}`,
                        category: dept.department.toLowerCase().replace(/\s+/g, "-"),
                        priority: ["high", "medium", "low"][Math.floor(Math.random() * 3)] as "high" | "medium" | "low",
                        status:
                          i < dept.resolved
                            ? "resolved"
                            : (["new", "assigned", "in-progress"][Math.floor(Math.random() * 3)] as
                                | "new"
                                | "assigned"
                                | "in-progress"),
                        coordinates: {
                          lat: 40.7128 + (Math.random() - 0.5) * 0.1 + deptIndex * 0.02,
                          lng: -74.006 + (Math.random() - 0.5) * 0.1 + deptIndex * 0.02,
                        },
                      })),
                    ),
                  ]}
                  userType="admin"
                  showClusters={true}
                  showHeatmap={true}
                  className="h-[400px]"
                />
              </CardContent>
            </Card>

            {/* Trends Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Trends</CardTitle>
                <CardDescription>Reports submitted vs resolved over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    reports: { label: "Reports Submitted", color: "hsl(var(--chart-1))" },
                    resolved: { label: "Reports Resolved", color: "hsl(var(--chart-3))" },
                  }}
                  className="h-80"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area
                        type="monotone"
                        dataKey="reports"
                        stackId="1"
                        stroke="var(--color-reports)"
                        fill="var(--color-reports)"
                        fillOpacity={0.6}
                      />
                      <Area
                        type="monotone"
                        dataKey="resolved"
                        stackId="2"
                        stroke="var(--color-resolved)"
                        fill="var(--color-resolved)"
                        fillOpacity={0.8}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Department Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Department Efficiency</CardTitle>
                  <CardDescription>Performance metrics by department</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      efficiency: { label: "Efficiency %", color: "hsl(var(--chart-2))" },
                    }}
                    className="h-64"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={departmentPerformance} layout="horizontal">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, 100]} />
                        <YAxis dataKey="department" type="category" width={100} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="efficiency" fill="var(--color-efficiency)" radius={[0, 4, 4, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Issue Categories */}
              <Card>
                <CardHeader>
                  <CardTitle>Issue Distribution</CardTitle>
                  <CardDescription>Breakdown by category</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      value: { label: "Reports", color: "hsl(var(--chart-1))" },
                    }}
                    className="h-64"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={issueCategories}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {issueCategories.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <ChartTooltip content={<ChartTooltipContent />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>

            {/* Predictive Hotspots */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Predictive Hotspots
                </CardTitle>
                <CardDescription>AI-powered predictions of potential issue areas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {predictiveHotspots.map((hotspot, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium">{hotspot.area}</span>
                        </div>
                        <Badge
                          variant="outline"
                          className={
                            hotspot.riskScore >= 7
                              ? "text-red-600 bg-red-50 border-red-200"
                              : hotspot.riskScore >= 5
                                ? "text-yellow-600 bg-yellow-50 border-yellow-200"
                                : "text-green-600 bg-green-50 border-green-200"
                          }
                        >
                          Risk: {hotspot.riskScore}/10
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>~{hotspot.predictedIssues} predicted issues</span>
                        <div className="flex items-center gap-1">
                          {hotspot.trend === "increasing" ? (
                            <TrendingUp className="w-4 h-4 text-red-500" />
                          ) : hotspot.trend === "decreasing" ? (
                            <TrendingDown className="w-4 h-4 text-green-500" />
                          ) : (
                            <div className="w-4 h-4 bg-yellow-500 rounded-full" />
                          )}
                          <span className="capitalize">{hotspot.trend}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case "departments":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Department Overview</h2>

            <div className="grid gap-6">
              {departmentPerformance.map((dept, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold">{dept.department}</h3>
                        <p className="text-sm text-muted-foreground">
                          {dept.resolved + dept.pending} total reports this month
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className={
                          dept.efficiency >= 90
                            ? "text-green-600 bg-green-50 border-green-200"
                            : dept.efficiency >= 80
                              ? "text-yellow-600 bg-yellow-50 border-yellow-200"
                              : "text-red-600 bg-red-50 border-red-200"
                        }
                      >
                        {dept.efficiency}% Efficiency
                      </Badge>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-accent">{dept.resolved}</div>
                        <div className="text-sm text-muted-foreground">Resolved</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-yellow-600">{dept.pending}</div>
                        <div className="text-sm text-muted-foreground">Pending</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">{dept.avgTime}d</div>
                        <div className="text-sm text-muted-foreground">Avg Time</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )

      case "communications":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Mass Communications</h2>
                <p className="text-muted-foreground">Send city-wide alerts and updates</p>
              </div>
              <Button onClick={() => setIsAlertModalOpen(true)} className="bg-secondary hover:bg-secondary/90">
                <Megaphone className="w-4 h-4 mr-2" />
                New Alert
              </Button>
            </div>

            {/* Recent Alerts */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Alerts</CardTitle>
                <CardDescription>City-wide communications and notifications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentAlerts.map((alert) => (
                    <div key={alert.id} className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(alert.status)}`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium truncate">{alert.title}</h4>
                          <Badge variant="outline" className={getAlertTypeColor(alert.type)}>
                            {alert.type}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(alert.timestamp).toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {alert.affected}
                          </span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )

      default:
        return (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">City Overview Dashboard</h2>
                <p className="text-muted-foreground">Real-time insights across all departments</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="border-l-4 border-l-primary bg-gradient-to-br from-primary/5 to-transparent">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-3xl font-bold text-primary">{totalReports}</div>
                      <div className="text-sm text-muted-foreground">Total Reports</div>
                      <div className="flex items-center gap-1 mt-1 text-xs text-green-600">
                        <TrendingUp className="w-3 h-3" />
                        +12% from last month
                      </div>
                    </div>
                    <BarChart3 className="w-10 h-10 text-primary/60" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-accent bg-gradient-to-br from-accent/5 to-transparent">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-3xl font-bold text-accent">{totalResolved}</div>
                      <div className="text-sm text-muted-foreground">Resolved</div>
                      <div className="flex items-center gap-1 mt-1 text-xs text-green-600">
                        <TrendingUp className="w-3 h-3" />
                        +8% resolution rate
                      </div>
                    </div>
                    <CheckCircle className="w-10 h-10 text-accent/60" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-yellow-500 bg-gradient-to-br from-yellow-50 to-transparent">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-3xl font-bold text-yellow-600">{totalPending}</div>
                      <div className="text-sm text-muted-foreground">Pending</div>
                      <div className="flex items-center gap-1 mt-1 text-xs text-red-600">
                        <TrendingDown className="w-3 h-3" />
                        -5% from last week
                      </div>
                    </div>
                    <Clock className="w-10 h-10 text-yellow-500/60" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-secondary bg-gradient-to-br from-secondary/5 to-transparent">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-3xl font-bold text-secondary">{avgResolutionTime}d</div>
                      <div className="text-sm text-muted-foreground">Avg Resolution</div>
                      <div className="flex items-center gap-1 mt-1 text-xs text-green-600">
                        <TrendingDown className="w-3 h-3" />
                        -0.3d improvement
                      </div>
                    </div>
                    <AlertTriangle className="w-10 h-10 text-secondary/60" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Monthly Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Resolution Performance</CardTitle>
                  <CardDescription>Monthly resolution trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      avgTime: { label: "Avg Resolution Time (days)", color: "hsl(var(--chart-2))" },
                    }}
                    className="h-64"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={monthlyTrends}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line
                          type="monotone"
                          dataKey="avgTime"
                          stroke="var(--color-avgTime)"
                          strokeWidth={3}
                          dot={{ fill: "var(--color-avgTime)", strokeWidth: 2, r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Department Comparison */}
              <Card>
                <CardHeader>
                  <CardTitle>Department Performance</CardTitle>
                  <CardDescription>Reports resolved by department</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      resolved: { label: "Resolved Reports", color: "hsl(var(--chart-3))" },
                    }}
                    className="h-64"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={departmentPerformance}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="department" angle={-45} textAnchor="end" height={80} />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="resolved" fill="var(--color-resolved)" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent High-Priority Reports</CardTitle>
                <CardDescription>Reports requiring immediate attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentAlerts.slice(0, 3).map((alert) => (
                    <div
                      key={alert.id}
                      className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted/25 transition-colors"
                    >
                      <div className={`w-3 h-3 rounded-full ${getStatusColor(alert.status)}`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium truncate">{alert.title}</h4>
                          <Badge variant="outline" className={getAlertTypeColor(alert.type)}>
                            {alert.type}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">{alert.affected}</div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(alert.timestamp).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-background dark">
      <Navigation userType="admin" activeSection={activeSection} onSectionChange={setActiveSection} />

      <div className="md:ml-64 p-6">
        {/* Back Button */}
        <Button variant="ghost" onClick={onBack} className="mb-4 md:hidden">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        {renderDashboardContent()}
      </div>

      {/* Mass Communication Modal */}
      <Dialog open={isAlertModalOpen} onOpenChange={setIsAlertModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Megaphone className="w-5 h-5" />
              Send City-Wide Alert
            </DialogTitle>
            <DialogDescription>Broadcast important information to all citizens and departments</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="alert-type">Alert Type</Label>
              <Select value={alertType} onValueChange={setAlertType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select alert type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="emergency">Emergency</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="utility">Utility</SelectItem>
                  <SelectItem value="info">Information</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="alert-message">Message</Label>
              <Textarea
                id="alert-message"
                placeholder="Enter your alert message..."
                value={alertMessage}
                onChange={(e) => setAlertMessage(e.target.value)}
                rows={4}
              />
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <Button variant="outline" onClick={() => setIsAlertModalOpen(false)}>
                Cancel
              </Button>
              <Button className="bg-secondary hover:bg-secondary/90">
                <Send className="w-4 h-4 mr-2" />
                Send Alert
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
