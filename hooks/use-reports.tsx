"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"

export interface Report {
  id: string
  title: string
  description: string
  category: string
  priority: "low" | "medium" | "high"
  status: "submitted" | "acknowledged" | "in-progress" | "resolved"
  location: {
    address: string
    coordinates: { lat: number; lng: number }
  }
  images: string[]
  submittedBy: string
  submittedAt: Date
  updatedAt: Date
  assignedTo?: string
  resolvedImage?: string
  department?: string
  upvotes?: number
  comments?: Array<{
    id: string
    author: string
    content: string
    timestamp: Date
  }>
}

export function useReports() {
  const { user } = useAuth()
  const [reports, setReports] = useState<Report[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load reports from localStorage
    const storedReports = localStorage.getItem("civic_reports")
    if (storedReports) {
      const parsedReports = JSON.parse(storedReports).map((report: any) => ({
        ...report,
        submittedAt: new Date(report.submittedAt),
        updatedAt: new Date(report.updatedAt),
      }))
      setReports(parsedReports)
    }
    setIsLoading(false)
  }, [])

  const saveReports = (updatedReports: Report[]) => {
    setReports(updatedReports)
    localStorage.setItem("civic_reports", JSON.stringify(updatedReports))
  }

  const addReport = (reportData: Omit<Report, "id" | "submittedAt" | "updatedAt" | "submittedBy">) => {
    if (!user) return

    const newReport: Report = {
      ...reportData,
      id: Math.random().toString(36).substr(2, 9),
      submittedBy: user.id,
      submittedAt: new Date(),
      updatedAt: new Date(),
      upvotes: 0,
      comments: [],
    }

    const updatedReports = [...reports, newReport]
    saveReports(updatedReports)
    return newReport
  }

  const updateReport = (reportId: string, updates: Partial<Report>) => {
    const updatedReports = reports.map((report) =>
      report.id === reportId ? { ...report, ...updates, updatedAt: new Date() } : report,
    )
    saveReports(updatedReports)
  }

  const deleteReport = (reportId: string) => {
    const updatedReports = reports.filter((report) => report.id !== reportId)
    saveReports(updatedReports)
  }

  const getUserReports = () => {
    if (!user) return []
    return reports.filter((report) => report.submittedBy === user.id)
  }

  const getDepartmentReports = () => {
    if (!user || user.userType === "citizen") return []

    const departmentMapping: Record<string, string[]> = {
      "Public Works": ["pothole", "streetlight", "road-damage"],
      Sanitation: ["garbage", "recycling", "litter"],
      Transportation: ["traffic", "parking", "road-signs"],
      "Parks & Recreation": ["park-maintenance", "playground", "green-spaces"],
      Utilities: ["water", "power", "gas"],
      Administration: [], // Admin sees all
    }

    if (user.userType === "admin") return reports

    const departmentCategories = departmentMapping[user.department || ""] || []
    return reports.filter((report) => departmentCategories.includes(report.category))
  }

  const upvoteReport = (reportId: string) => {
    const updatedReports = reports.map((report) =>
      report.id === reportId ? { ...report, upvotes: (report.upvotes || 0) + 1, updatedAt: new Date() } : report,
    )
    saveReports(updatedReports)
  }

  const addComment = (reportId: string, content: string) => {
    if (!user) return

    const comment = {
      id: Math.random().toString(36).substr(2, 9),
      author: user.name,
      content,
      timestamp: new Date(),
    }

    const updatedReports = reports.map((report) =>
      report.id === reportId
        ? {
            ...report,
            comments: [...(report.comments || []), comment],
            updatedAt: new Date(),
          }
        : report,
    )
    saveReports(updatedReports)
  }

  return {
    reports,
    isLoading,
    addReport,
    updateReport,
    deleteReport,
    getUserReports,
    getDepartmentReports,
    upvoteReport,
    addComment,
  }
}
