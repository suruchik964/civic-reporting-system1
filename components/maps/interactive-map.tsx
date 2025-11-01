"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Minus, Layers, Filter } from "lucide-react"
import { cn } from "@/lib/utils"

interface MapReport {
  id: string
  title: string
  category: string
  priority: "low" | "medium" | "high"
  status: "new" | "assigned" | "in-progress" | "resolved"
  coordinates: { lat: number; lng: number }
  submittedBy?: string
  assignedTo?: string
  image?: string
}

interface InteractiveMapProps {
  reports: MapReport[]
  userType: "citizen" | "staff" | "admin"
  onReportClick?: (report: MapReport) => void
  onLocationSelect?: (coordinates: { lat: number; lng: number }) => void
  showClusters?: boolean
  showHeatmap?: boolean
  className?: string
}

// Mock map data - simulating different areas of a city
const mockMapReports: MapReport[] = [
  {
    id: "1",
    title: "Large pothole on Main Street",
    category: "pothole",
    priority: "high",
    status: "in-progress",
    coordinates: { lat: 40.7128, lng: -74.006 },
    submittedBy: "Sarah M.",
    assignedTo: "Mike Rodriguez",
  },
  {
    id: "2",
    title: "Broken streetlight",
    category: "streetlight",
    priority: "medium",
    status: "assigned",
    coordinates: { lat: 40.7589, lng: -73.9851 },
    submittedBy: "Mike R.",
    assignedTo: "Lisa Chen",
  },
  {
    id: "3",
    title: "Graffiti removal needed",
    category: "graffiti",
    priority: "low",
    status: "resolved",
    coordinates: { lat: 40.7505, lng: -73.9934 },
    submittedBy: "Lisa K.",
    assignedTo: "Carlos Santos",
  },
  {
    id: "4",
    title: "Damaged sidewalk",
    category: "sidewalk",
    priority: "high",
    status: "new",
    coordinates: { lat: 40.7282, lng: -73.7949 },
    submittedBy: "Tom H.",
  },
  {
    id: "5",
    title: "Water leak",
    category: "water",
    priority: "high",
    status: "in-progress",
    coordinates: { lat: 40.7614, lng: -73.9776 },
    submittedBy: "Jane D.",
    assignedTo: "Mike Rodriguez",
  },
  {
    id: "6",
    title: "Trash overflow",
    category: "sanitation",
    priority: "medium",
    status: "assigned",
    coordinates: { lat: 40.7505, lng: -73.9944 },
    submittedBy: "Alex P.",
    assignedTo: "Carlos Santos",
  },
]

function InteractiveMap({
  reports = mockMapReports,
  userType,
  onReportClick,
  onLocationSelect,
  showClusters = true,
  showHeatmap = false,
  className,
}: InteractiveMapProps) {
  const [zoomLevel, setZoomLevel] = useState(12)
  const [selectedReport, setSelectedReport] = useState<string | null>(null)
  const [mapCenter, setMapCenter] = useState({ lat: 40.7128, lng: -74.006 })
  const [showFilters, setShowFilters] = useState(false)
  const [filterPriority, setFilterPriority] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")

  // Simulate clustering logic
  const clusterReports = (reports: MapReport[], zoomLevel: number) => {
    if (!showClusters || zoomLevel > 14) return reports.map((r) => ({ ...r, clustered: false, clusterSize: 1 }))

    const clusters: any[] = []
    const processed = new Set<string>()

    reports.forEach((report) => {
      if (processed.has(report.id)) return

      const nearby = reports.filter((r) => {
        if (processed.has(r.id) || r.id === report.id) return false
        const distance = Math.sqrt(
          Math.pow(r.coordinates.lat - report.coordinates.lat, 2) +
            Math.pow(r.coordinates.lng - report.coordinates.lng, 2),
        )
        return distance < 0.01 // Cluster threshold
      })

      if (nearby.length > 0) {
        clusters.push({
          ...report,
          clustered: true,
          clusterSize: nearby.length + 1,
          clusterReports: [report, ...nearby],
        })
        processed.add(report.id)
        nearby.forEach((r) => processed.add(r.id))
      } else {
        clusters.push({ ...report, clustered: false, clusterSize: 1 })
        processed.add(report.id)
      }
    })

    return clusters
  }

  const filteredReports = reports.filter((report) => {
    const matchesPriority = filterPriority === "all" || report.priority === filterPriority
    const matchesStatus = filterStatus === "all" || report.status === filterStatus
    return matchesPriority && matchesStatus
  })

  const clusteredReports = clusterReports(filteredReports, zoomLevel)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500 border-red-600"
      case "medium":
        return "bg-yellow-500 border-yellow-600"
      case "low":
        return "bg-green-500 border-green-600"
      default:
        return "bg-gray-500 border-gray-600"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-500"
      case "assigned":
        return "bg-purple-500"
      case "in-progress":
        return "bg-yellow-500"
      case "resolved":
        return "bg-accent"
      default:
        return "bg-gray-500"
    }
  }

  const handleMapClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (onLocationSelect) {
      const rect = event.currentTarget.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top

      // Convert pixel coordinates to lat/lng (mock calculation)
      const lat = mapCenter.lat + (y - rect.height / 2) * 0.0001
      const lng = mapCenter.lng + (x - rect.width / 2) * 0.0001

      onLocationSelect({ lat, lng })
    }
  }

  const handleReportClick = (report: MapReport, event: React.MouseEvent) => {
    event.stopPropagation()
    setSelectedReport(report.id)
    onReportClick?.(report)
  }

  return (
    <Card className={cn("relative overflow-hidden", className)}>
      <CardContent className="p-0 relative">
        {/* Map Controls */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
          <div className="bg-background/90 backdrop-blur-sm rounded-lg p-1 border shadow-sm">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setZoomLevel(Math.min(18, zoomLevel + 1))}
              className="h-8 w-8"
            >
              <Plus className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setZoomLevel(Math.max(8, zoomLevel - 1))}
              className="h-8 w-8"
            >
              <Minus className="w-4 h-4" />
            </Button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="bg-background/90 backdrop-blur-sm"
          >
            <Filter className="w-4 h-4 mr-1" />
            Filters
          </Button>

          {userType === "admin" && (
            <Button variant="outline" size="sm" className="bg-background/90 backdrop-blur-sm">
              <Layers className="w-4 h-4 mr-1" />
              Layers
            </Button>
          )}
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="absolute top-4 left-4 z-10 bg-background/95 backdrop-blur-sm rounded-lg p-4 border shadow-lg min-w-48">
            <h4 className="font-medium mb-3">Map Filters</h4>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium">Priority</label>
                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className="w-full mt-1 p-1 border rounded text-sm"
                >
                  <option value="all">All Priorities</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Status</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full mt-1 p-1 border rounded text-sm"
                >
                  <option value="all">All Status</option>
                  <option value="new">New</option>
                  <option value="assigned">Assigned</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Map Area */}
        <div
          className="relative w-full h-96 bg-gradient-to-br from-blue-50 to-green-50 cursor-crosshair overflow-hidden"
          onClick={handleMapClick}
        >
          {/* Grid Pattern to simulate map */}
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#94a3b8" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* Street Lines */}
          <svg className="absolute inset-0 w-full h-full">
            <line x1="0" y1="30%" x2="100%" y2="35%" stroke="#64748b" strokeWidth="3" opacity="0.6" />
            <line x1="0" y1="60%" x2="100%" y2="55%" stroke="#64748b" strokeWidth="2" opacity="0.6" />
            <line x1="20%" y1="0" x2="25%" y2="100%" stroke="#64748b" strokeWidth="2" opacity="0.6" />
            <line x1="70%" y1="0" x2="75%" y2="100%" stroke="#64748b" strokeWidth="3" opacity="0.6" />
          </svg>

          {/* Report Markers */}
          {clusteredReports.map((report, index) => {
            // Convert lat/lng to pixel coordinates (mock calculation)
            const x = (((report.coordinates.lng - mapCenter.lng) * 1000 + 200) % 380) + 10
            const y = (((mapCenter.lat - report.coordinates.lat) * 1000 + 150) % 360) + 20

            return (
              <div
                key={report.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                style={{ left: `${x}px`, top: `${y}px` }}
                onClick={(e) => handleReportClick(report, e)}
              >
                {report.clustered ? (
                  // Cluster Marker
                  <div className="relative">
                    <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm border-2 border-white shadow-lg hover:scale-110 transition-transform">
                      {report.clusterSize}
                    </div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                  </div>
                ) : (
                  // Individual Marker
                  <div className="relative">
                    <div
                      className={cn(
                        "w-6 h-6 rounded-full border-2 border-white shadow-lg hover:scale-125 transition-all duration-200",
                        getPriorityColor(report.priority),
                        report.priority === "high" && "animate-pulse",
                        selectedReport === report.id && "ring-2 ring-primary ring-offset-2",
                      )}
                    />
                    {/* Status indicator */}
                    <div
                      className={cn(
                        "absolute -top-1 -right-1 w-3 h-3 rounded-full border border-white",
                        getStatusColor(report.status),
                      )}
                    />
                  </div>
                )}

                {/* Tooltip on hover */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
                  <div className="bg-background border rounded-lg shadow-lg p-3 min-w-48 text-sm">
                    <div className="font-medium">{report.title}</div>
                    <div className="text-muted-foreground text-xs mt-1">
                      {report.category} • {report.priority} priority
                    </div>
                    {report.submittedBy && <div className="text-muted-foreground text-xs">by {report.submittedBy}</div>}
                    {report.assignedTo && (
                      <div className="text-muted-foreground text-xs">assigned to {report.assignedTo}</div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}

          {/* Heatmap overlay for admin */}
          {userType === "admin" && showHeatmap && (
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/4 left-1/3 w-24 h-24 bg-red-500/20 rounded-full blur-xl" />
              <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-yellow-500/15 rounded-full blur-xl" />
              <div className="absolute bottom-1/3 left-1/4 w-20 h-20 bg-red-500/25 rounded-full blur-xl" />
            </div>
          )}
        </div>

        {/* Map Legend */}
        <div className="absolute bottom-4 left-4 bg-background/95 backdrop-blur-sm rounded-lg p-3 border shadow-sm">
          <h4 className="text-sm font-medium mb-2">Legend</h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full" />
              <span>High Priority</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full" />
              <span>Medium Priority</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <span>Low Priority</span>
            </div>
            {showClusters && (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                  3
                </div>
                <span>Clustered Reports</span>
              </div>
            )}
          </div>
        </div>

        {/* Zoom Level Indicator */}
        <div className="absolute bottom-4 right-4 bg-background/95 backdrop-blur-sm rounded px-2 py-1 text-xs border">
          Zoom: {zoomLevel}
        </div>
      </CardContent>
    </Card>
  )
}

export { InteractiveMap }
export default InteractiveMap
