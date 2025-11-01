"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Navigation } from "@/components/layout/navigation"
import InteractiveMap from "@/components/maps/interactive-map"
import { useAuth } from "@/contexts/auth-context"
import { useReports } from "@/hooks/use-reports"
import {
  Clock,
  MapPin,
  User,
  AlertTriangle,
  CheckCircle,
  Search,
  Calendar,
  FileText,
  Upload,
  Eye,
  Edit3,
  Send,
} from "lucide-react"

const fieldWorkers = [
  { id: "fw-1", name: "Mike Rodriguez", specialization: "Road Maintenance" },
  { id: "fw-2", name: "Lisa Chen", specialization: "Electrical/Lighting" },
  { id: "fw-3", name: "Carlos Santos", specialization: "Cleaning/Maintenance" },
  { id: "fw-4", name: "Jennifer Park", specialization: "Concrete/Sidewalks" },
]

export function StaffDashboard() {
  const [activeSection, setActiveSection] = useState("dashboard")
  const [selectedReport, setSelectedReport] = useState<string | null>(null)
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterPriority, setFilterPriority] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [newNote, setNewNote] = useState("")
  const [assigneeId, setAssigneeId] = useState("")
  const [reportStatus, setReportStatus] = useState("")

  const { user } = useAuth()
  const { getDepartmentReports, updateReport, addComment } = useReports()
  const departmentReports = getDepartmentReports()

  const getStatusColor = (status: string) => {
    switch (status) {
      case "submitted":
        return "bg-blue-500"
      case "acknowledged":
        return "bg-purple-500"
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
      case "submitted":
        return "New"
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
        return "text-red-600 bg-red-50 border-red-200"
      case "medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "low":
        return "text-green-600 bg-green-50 border-green-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const filteredReports = departmentReports.filter((report) => {
    const matchesSearch =
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.location.address.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || report.status === filterStatus
    const matchesPriority = filterPriority === "all" || report.priority === filterPriority

    return matchesSearch && matchesStatus && matchesPriority
  })

  const selectedReportData = departmentReports.find((r) => r.id === selectedReport)

  const handleUpdateReport = () => {
    if (!selectedReport) return

    const updates: any = {}
    if (assigneeId) {
      const worker = fieldWorkers.find((w) => w.id === assigneeId)
      if (worker) updates.assignedTo = worker.name
    }
    if (reportStatus) updates.status = reportStatus

    updateReport(selectedReport, updates)
    setAssigneeId("")
    setReportStatus("")
  }

  const handleAddNote = () => {
    if (!selectedReport || !newNote.trim()) return

    addComment(selectedReport, newNote)
    setNewNote("")
  }

  const renderDashboardContent = () => {
    switch (activeSection) {
      case "reports":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Reports Queue</h2>
                <p className="text-muted-foreground">
                  Manage and assign reports for {user?.department || "your department"}
                </p>
              </div>
              <Badge variant="secondary" className="bg-secondary/10 text-secondary">
                {filteredReports.length} Reports
              </Badge>
            </div>

            {/* Filters */}
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Search reports..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="submitted">New</SelectItem>
                      <SelectItem value="acknowledged">Acknowledged</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={filterPriority} onValueChange={setFilterPriority}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priority</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Reports Table */}
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b bg-muted/50">
                      <tr>
                        <th className="text-left p-4 font-medium">Report</th>
                        <th className="text-left p-4 font-medium">Priority</th>
                        <th className="text-left p-4 font-medium">Status</th>
                        <th className="text-left p-4 font-medium">Assigned To</th>
                        <th className="text-left p-4 font-medium">Date</th>
                        <th className="text-left p-4 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredReports.map((report) => (
                        <tr key={report.id} className="border-b hover:bg-muted/25 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              {report.images.length > 0 && (
                                <img
                                  src={report.images[0] || "/placeholder.svg"}
                                  alt={report.title}
                                  className="w-12 h-12 rounded-lg object-cover"
                                />
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="font-medium truncate">{report.title}</div>
                                <div className="text-sm text-muted-foreground flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {report.location.address}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <Badge variant="outline" className={getPriorityColor(report.priority)}>
                              {report.priority}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${getStatusColor(report.status)}`} />
                              <span className="text-sm font-medium">{getStatusText(report.status)}</span>
                            </div>
                          </td>
                          <td className="p-4">
                            {report.assignedTo ? (
                              <div className="flex items-center gap-2">
                                <User className="w-4 h-4 text-muted-foreground" />
                                <span className="text-sm">{report.assignedTo}</span>
                              </div>
                            ) : (
                              <span className="text-sm text-muted-foreground">Unassigned</span>
                            )}
                          </td>
                          <td className="p-4">
                            <div className="text-sm text-muted-foreground">
                              {report.submittedAt.toLocaleDateString()}
                            </div>
                          </td>
                          <td className="p-4">
                            <Button variant="outline" size="sm" onClick={() => setSelectedReport(report.id)}>
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case "map":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Department Area Map</h2>
                <p className="text-muted-foreground">Reports in {user?.department || "your department"} jurisdiction</p>
              </div>
              <Badge variant="secondary" className="bg-secondary/10 text-secondary">
                {departmentReports.length} Reports
              </Badge>
            </div>

            <InteractiveMap
              reports={departmentReports.map((report) => ({
                id: report.id,
                title: report.title,
                category: report.category,
                priority: report.priority,
                status: report.status,
                coordinates: report.location.coordinates,
                submittedBy: report.submittedBy,
                assignedTo: report.assignedTo,
              }))}
              userType="staff"
              onReportClick={(report) => setSelectedReport(report.id)}
              showClusters={true}
              className="h-[500px]"
            />
          </div>
        )

      case "team":
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Team Management</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {fieldWorkers.map((worker) => (
                <Card key={worker.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <div className="font-medium">{worker.name}</div>
                        <div className="text-sm text-muted-foreground">{worker.specialization}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )

      default:
        return (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Welcome, {user?.name || "Staff Member"}</h2>
                <p className="text-muted-foreground">
                  {user?.department || "Department"} • {user?.employeeId || "Staff"}
                </p>
              </div>
              <Badge variant="secondary" className="bg-secondary/10 text-secondary">
                {user?.employeeId || "STAFF-001"}
              </Badge>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="border-l-4 border-l-blue-500">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-blue-600">
                        {departmentReports.filter((r) => r.status === "submitted").length}
                      </div>
                      <div className="text-sm text-muted-foreground">New Reports</div>
                    </div>
                    <AlertTriangle className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-yellow-500">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-yellow-600">
                        {departmentReports.filter((r) => r.status === "in-progress").length}
                      </div>
                      <div className="text-sm text-muted-foreground">In Progress</div>
                    </div>
                    <Clock className="w-8 h-8 text-yellow-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-accent">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-accent">
                        {departmentReports.filter((r) => r.status === "resolved").length}
                      </div>
                      <div className="text-sm text-muted-foreground">Resolved</div>
                    </div>
                    <CheckCircle className="w-8 h-8 text-accent" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-red-500">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-red-600">
                        {departmentReports.filter((r) => r.priority === "high").length}
                      </div>
                      <div className="text-sm text-muted-foreground">High Priority</div>
                    </div>
                    <AlertTriangle className="w-8 h-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent High Priority Reports */}
            <Card>
              <CardHeader>
                <CardTitle>High Priority Reports</CardTitle>
                <CardDescription>Reports requiring immediate attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {departmentReports
                    .filter((r) => r.priority === "high")
                    .slice(0, 3)
                    .map((report) => (
                      <div key={report.id} className="flex items-center gap-4 p-4 border rounded-lg">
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
                            <Badge variant="outline" className="text-red-600 bg-red-50 border-red-200">
                              High Priority
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {report.location.address}
                            </span>
                            <span className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              {report.assignedTo || "Unassigned"}
                            </span>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => setSelectedReport(report.id)}>
                          Manage
                        </Button>
                      </div>
                    ))}
                  {departmentReports.filter((r) => r.priority === "high").length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      <CheckCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No high priority reports</p>
                      <p className="text-sm">Great job keeping up with urgent issues!</p>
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
      <Navigation userType="staff" activeSection={activeSection} onSectionChange={setActiveSection} />

      <div className="md:ml-64 p-6">{renderDashboardContent()}</div>

      {/* Report Detail Modal */}
      {selectedReportData && (
        <Dialog open={!!selectedReport} onOpenChange={() => setSelectedReport(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                {selectedReportData.title}
              </DialogTitle>
              <DialogDescription>
                Report ID: {selectedReportData.id} • Submitted {selectedReportData.submittedAt.toLocaleDateString()}
              </DialogDescription>
            </DialogHeader>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Left Column - Report Details */}
              <div className="space-y-4">
                {selectedReportData.images.length > 0 && (
                  <div>
                    <img
                      src={selectedReportData.images[0] || "/placeholder.svg"}
                      alt={selectedReportData.title}
                      className="w-full h-48 rounded-lg object-cover"
                    />
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={getPriorityColor(selectedReportData.priority)}>
                      {selectedReportData.priority} priority
                    </Badge>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span>{selectedReportData.location.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span>{selectedReportData.submittedAt.toLocaleString()}</span>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium">Description</Label>
                    <p className="text-sm text-muted-foreground mt-1">{selectedReportData.description}</p>
                  </div>
                </div>

                {/* Resolution Photo */}
                {selectedReportData.resolvedImage && (
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Resolution Photo</Label>
                    <img
                      src={selectedReportData.resolvedImage || "/placeholder.svg"}
                      alt="Resolution"
                      className="w-full h-32 rounded object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Right Column - Management */}
              <div className="space-y-4">
                {/* Assignment */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Assignment & Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <Label htmlFor="assignee">Assign to Field Worker</Label>
                      <Select value={assigneeId} onValueChange={setAssigneeId}>
                        <SelectTrigger>
                          <SelectValue placeholder={selectedReportData.assignedTo || "Select worker"} />
                        </SelectTrigger>
                        <SelectContent>
                          {fieldWorkers.map((worker) => (
                            <SelectItem key={worker.id} value={worker.id}>
                              {worker.name} - {worker.specialization}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="status">Update Status</Label>
                      <Select value={reportStatus} onValueChange={setReportStatus}>
                        <SelectTrigger>
                          <SelectValue placeholder={getStatusText(selectedReportData.status)} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="submitted">New</SelectItem>
                          <SelectItem value="acknowledged">Acknowledged</SelectItem>
                          <SelectItem value="in-progress">In Progress</SelectItem>
                          <SelectItem value="resolved">Resolved</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button className="w-full bg-secondary hover:bg-secondary/90" onClick={handleUpdateReport}>
                      <Edit3 className="w-4 h-4 mr-2" />
                      Update Assignment
                    </Button>
                  </CardContent>
                </Card>

                {/* Internal Notes */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Internal Notes</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {selectedReportData.comments?.map((comment) => (
                        <div key={comment.id} className="text-sm p-2 bg-muted rounded">
                          <div className="font-medium">{comment.author}</div>
                          <div className="text-muted-foreground text-xs">{comment.timestamp.toLocaleString()}</div>
                          <div className="mt-1">{comment.content}</div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <Textarea
                        placeholder="Add internal note..."
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        rows={3}
                      />
                      <Button size="sm" className="w-full" onClick={handleAddNote}>
                        <Send className="w-4 h-4 mr-2" />
                        Add Note
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Upload Resolution Photo */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Resolution Photo</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full bg-transparent" asChild>
                      <label htmlFor="resolution-photo" className="cursor-pointer">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload "After" Photo
                      </label>
                    </Button>
                    <input id="resolution-photo" type="file" accept="image/*" className="hidden" />
                  </CardContent>
                </Card>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
