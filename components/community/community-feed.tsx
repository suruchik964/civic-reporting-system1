"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { InteractiveMap } from "@/components/maps/interactive-map"
import { ThumbsUp, MessageSquare, MapPin, Clock, Filter, Search, Users, Map } from "lucide-react"

// Mock community reports data
const communityReports = [
  {
    id: "c1",
    title: "Large pothole causing traffic delays",
    author: "Sarah M.",
    location: "Main St & 5th Ave",
    category: "pothole",
    priority: "high" as const,
    status: "in-progress" as const,
    date: "2 hours ago",
    image: "/street-pothole.png",
    upvotes: 24,
    comments: 8,
    description: "This pothole has been growing larger and is now causing cars to swerve into the other lane.",
    coordinates: { lat: 40.7128, lng: -74.006 },
  },
  {
    id: "c2",
    title: "Broken streetlight creating safety concern",
    author: "Mike R.",
    location: "Park Avenue",
    category: "streetlight",
    priority: "medium" as const,
    status: "new" as const,
    date: "5 hours ago",
    image: "/broken-streetlight-night.png",
    upvotes: 15,
    comments: 3,
    description: "The streetlight has been out for a week, making the area very dark at night.",
    coordinates: { lat: 40.7589, lng: -73.9851 },
  },
  {
    id: "c3",
    title: "Graffiti on community center wall",
    author: "Lisa K.",
    location: "Downtown Plaza",
    category: "graffiti",
    priority: "low" as const,
    status: "resolved" as const,
    date: "1 day ago",
    image: "/graffiti-building-wall.png",
    upvotes: 12,
    comments: 5,
    description: "Large graffiti tag appeared overnight on the side of the community center.",
    coordinates: { lat: 40.7505, lng: -73.9934 },
  },
  {
    id: "c4",
    title: "Damaged sidewalk near school",
    author: "Tom H.",
    location: "School District Area",
    category: "sidewalk",
    priority: "high" as const,
    status: "new" as const,
    date: "3 hours ago",
    image: "/cracked-concrete-sidewalk.jpg",
    upvotes: 31,
    comments: 12,
    description: "Cracked sidewalk creating tripping hazard for students walking to school.",
    coordinates: { lat: 40.7282, lng: -73.7949 },
  },
]

export function CommunityFeed() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [sortBy, setSortBy] = useState("recent")
  const [viewMode, setViewMode] = useState<"list" | "map">("list")
  const [selectedReport, setSelectedReport] = useState<string | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-500"
      case "in-progress":
        return "bg-yellow-500"
      case "resolved":
        return "bg-accent"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "new":
        return "New"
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
        return "text-red-600 bg-red-50 border-red-200"
      case "medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "low":
        return "text-green-600 bg-green-50 border-green-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const filteredReports = communityReports.filter((report) => {
    const matchesSearch =
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === "all" || report.category === filterCategory
    const matchesStatus = filterStatus === "all" || report.status === filterStatus

    return matchesSearch && matchesCategory && matchesStatus
  })

  // Convert reports to map format
  const mapReports = filteredReports.map((report) => ({
    id: report.id,
    title: report.title,
    category: report.category,
    priority: report.priority,
    status: report.status,
    coordinates: report.coordinates,
    submittedBy: report.author,
  }))

  const handleReportClick = (report: any) => {
    setSelectedReport(report.id)
    // Could open a modal or navigate to report details
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Community Feed</h2>
          <p className="text-muted-foreground">See what's happening in your neighborhood</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            {communityReports.length} Active Reports
          </Badge>
          <div className="flex border rounded-lg p-1">
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="h-8"
            >
              List
            </Button>
            <Button
              variant={viewMode === "map" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("map")}
              className="h-8"
            >
              <Map className="w-4 h-4 mr-1" />
              Map
            </Button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search reports by title or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="pothole">Potholes</SelectItem>
                <SelectItem value="streetlight">Streetlights</SelectItem>
                <SelectItem value="graffiti">Graffiti</SelectItem>
                <SelectItem value="sidewalk">Sidewalks</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="priority">Highest Priority</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Content */}
      {viewMode === "map" ? (
        <InteractiveMap
          reports={mapReports}
          userType="citizen"
          onReportClick={handleReportClick}
          showClusters={true}
          className="h-[600px]"
        />
      ) : (
        /* Reports Grid */
        <div className="grid gap-6">
          {filteredReports.map((report) => (
            <Card key={report.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <div className="md:flex">
                  {/* Image */}
                  <div className="md:w-80 md:flex-shrink-0">
                    <img
                      src={report.image || "/placeholder.svg"}
                      alt={report.title}
                      className="w-full h-48 md:h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className={getPriorityColor(report.priority)}>
                            {report.priority} priority
                          </Badge>
                          <div className="flex items-center gap-1">
                            <div className={`w-2 h-2 rounded-full ${getStatusColor(report.status)}`} />
                            <span className="text-sm text-muted-foreground">{getStatusText(report.status)}</span>
                          </div>
                        </div>
                        <h3 className="text-lg font-semibold mb-1">{report.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">by {report.author}</p>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4 line-clamp-2">{report.description}</p>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {report.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {report.date}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                          <ThumbsUp className="w-4 h-4 mr-1" />
                          {report.upvotes}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                          <MessageSquare className="w-4 h-4 mr-1" />
                          {report.comments}
                        </Button>
                      </div>

                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {filteredReports.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No reports found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
