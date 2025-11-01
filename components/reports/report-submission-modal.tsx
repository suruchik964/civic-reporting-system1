"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Camera, MapPin, Mic, Upload, CheckCircle, ArrowRight, ArrowLeft, X, FileText } from "lucide-react"

interface ReportSubmissionModalProps {
  isOpen: boolean
  onClose: () => void
}

type Step = "capture" | "describe" | "locate"

const issueTypes = [
  "Pothole",
  "Broken Streetlight",
  "Graffiti",
  "Damaged Sidewalk",
  "Trash/Litter",
  "Traffic Signal Issue",
  "Water Leak",
  "Other",
]

export function ReportSubmissionModal({ isOpen, onClose }: ReportSubmissionModalProps) {
  const [currentStep, setCurrentStep] = useState<Step>("capture")
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    image: null as File | null,
    coordinates: { lat: 40.7128, lng: -74.006 }, // Default to NYC
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isRecording, setIsRecording] = useState(false)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }))
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    onClose()
    // Reset form
    setFormData({
      title: "",
      description: "",
      category: "",
      location: "",
      image: null,
      coordinates: { lat: 40.7128, lng: -74.006 },
    })
    setCurrentStep("capture")
  }

  const getStepTitle = () => {
    switch (currentStep) {
      case "capture":
        return "Capture Evidence"
      case "describe":
        return "Describe the Issue"
      case "locate":
        return "Set Location"
      default:
        return ""
    }
  }

  const getStepDescription = () => {
    switch (currentStep) {
      case "capture":
        return "Take a photo or upload an image of the issue"
      case "describe":
        return "Provide details about what needs to be fixed"
      case "locate":
        return "Confirm the exact location of the issue"
      default:
        return ""
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case "capture":
        return formData.image !== null
      case "describe":
        return formData.title.trim() !== "" && formData.category !== ""
      case "locate":
        return formData.location.trim() !== ""
      default:
        return false
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case "capture":
        return (
          <div className="space-y-6">
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
              {formData.image ? (
                <div className="space-y-4">
                  <div className="w-32 h-32 mx-auto bg-muted rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-12 h-12 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium text-accent">Image uploaded successfully!</p>
                    <p className="text-sm text-muted-foreground">{formData.image.name}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <Camera className="w-16 h-16 text-muted-foreground mx-auto" />
                  <div>
                    <p className="font-medium">Upload a photo of the issue</p>
                    <p className="text-sm text-muted-foreground">
                      Clear photos help staff understand and prioritize your report
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <Button variant="outline" className="flex-1 bg-transparent" asChild>
                <label htmlFor="image-upload" className="cursor-pointer">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Photo
                </label>
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                <Camera className="w-4 h-4 mr-2" />
                Take Photo
              </Button>
            </div>

            <input id="image-upload" type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </div>
        )

      case "describe":
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Issue Title</Label>
                <Input
                  id="title"
                  placeholder="Brief description of the issue"
                  value={formData.title}
                  onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                />
              </div>

              <div>
                <Label htmlFor="category">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select issue type" />
                  </SelectTrigger>
                  <SelectContent>
                    {issueTypes.map((type) => (
                      <SelectItem key={type} value={type.toLowerCase()}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Detailed Description</Label>
                <Textarea
                  id="description"
                  placeholder="Provide more details about the issue..."
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  rows={4}
                />
              </div>
            </div>

            <Card className="bg-muted/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Button
                    variant={isRecording ? "destructive" : "outline"}
                    size="sm"
                    onClick={() => setIsRecording(!isRecording)}
                  >
                    <Mic className="w-4 h-4 mr-2" />
                    {isRecording ? "Stop Recording" : "Voice to Text"}
                  </Button>
                  {isRecording && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                      Recording...
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case "locate":
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="location">Address or Location</Label>
              <Input
                id="location"
                placeholder="Enter street address or landmark"
                value={formData.location}
                onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
              />
            </div>

            <Card>
              <CardContent className="p-4">
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <MapPin className="w-12 h-12 text-muted-foreground mx-auto" />
                    <p className="text-sm text-muted-foreground">Interactive map would be here</p>
                    <p className="text-xs text-muted-foreground">Drag the pin to adjust the exact location</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>
                GPS: {formData.coordinates.lat.toFixed(4)}, {formData.coordinates.lng.toFixed(4)}
              </span>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle>{getStepTitle()}</DialogTitle>
              <DialogDescription>{getStepDescription()}</DialogDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="flex items-center gap-4 py-4">
          {(["capture", "describe", "locate"] as Step[]).map((step, index) => {
            const isActive = currentStep === step
            const isCompleted =
              (step === "capture" && formData.image) ||
              (step === "describe" && formData.title && formData.category) ||
              (step === "locate" && formData.location)

            return (
              <div key={step} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    isCompleted
                      ? "bg-accent text-accent-foreground"
                      : isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {isCompleted ? <CheckCircle className="w-4 h-4" /> : index + 1}
                </div>
                <span className={`text-sm ${isActive ? "font-medium" : "text-muted-foreground"}`}>
                  {step.charAt(0).toUpperCase() + step.slice(1)}
                </span>
                {index < 2 && <ArrowRight className="w-4 h-4 text-muted-foreground" />}
              </div>
            )
          })}
        </div>

        {/* Step Content */}
        <div className="py-4">{renderStepContent()}</div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-4 border-t">
          <Button
            variant="outline"
            onClick={() => {
              if (currentStep === "capture") {
                onClose()
              } else if (currentStep === "describe") {
                setCurrentStep("capture")
              } else if (currentStep === "locate") {
                setCurrentStep("describe")
              }
            }}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {currentStep === "capture" ? "Cancel" : "Back"}
          </Button>

          <Button
            onClick={() => {
              if (currentStep === "capture") {
                setCurrentStep("describe")
              } else if (currentStep === "describe") {
                setCurrentStep("locate")
              } else if (currentStep === "locate") {
                handleSubmit()
              }
            }}
            disabled={!canProceed() || isSubmitting}
            className="bg-primary hover:bg-primary/90"
          >
            {isSubmitting ? (
              "Submitting..."
            ) : currentStep === "locate" ? (
              <>
                <FileText className="w-4 h-4 mr-2" />
                Submit Report
              </>
            ) : (
              <>
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
