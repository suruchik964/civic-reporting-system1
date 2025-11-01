"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Trophy, Star, Award, Target, Zap, Shield, Sparkles, Crown, Medal, Gift } from "lucide-react"
import { cn } from "@/lib/utils"

interface Achievement {
  id: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  category: "reporting" | "engagement" | "impact" | "special"
  points: number
  requirement: number
  progress: number
  unlocked: boolean
  rarity: "common" | "rare" | "epic" | "legendary"
  unlockedDate?: string
}

interface AchievementSystemProps {
  userStats: {
    civicPoints: number
    reportsSubmitted: number
    issuesResolved: number
    upvotesReceived: number
    commentsReceived: number
    streakDays: number
  }
}

const mockAchievements: Achievement[] = [
  {
    id: "first-report",
    title: "First Steps",
    description: "Submit your first civic report",
    icon: Target,
    category: "reporting",
    points: 50,
    requirement: 1,
    progress: 1,
    unlocked: true,
    rarity: "common",
    unlockedDate: "2024-01-10",
  },
  {
    id: "pothole-protector",
    title: "Pothole Protector",
    description: "Report 5 pothole issues",
    icon: Shield,
    category: "reporting",
    points: 200,
    requirement: 5,
    progress: 3,
    unlocked: false,
    rarity: "rare",
  },
  {
    id: "sanitation-champion",
    title: "Sanitation Champion",
    description: "Report 10 sanitation issues",
    icon: Sparkles,
    category: "reporting",
    points: 300,
    requirement: 10,
    progress: 2,
    unlocked: false,
    rarity: "rare",
  },
  {
    id: "community-hero",
    title: "Community Hero",
    description: "Have 5 of your reports resolved",
    icon: Award,
    category: "impact",
    points: 500,
    requirement: 5,
    progress: 5,
    unlocked: true,
    rarity: "epic",
    unlockedDate: "2024-01-15",
  },
  {
    id: "streak-master",
    title: "Streak Master",
    description: "Report issues for 7 consecutive days",
    icon: Zap,
    category: "engagement",
    points: 400,
    requirement: 7,
    progress: 4,
    unlocked: false,
    rarity: "epic",
  },
  {
    id: "civic-legend",
    title: "Civic Legend",
    description: "Earn 5000 civic points",
    icon: Crown,
    category: "special",
    points: 1000,
    requirement: 5000,
    progress: 1250,
    unlocked: false,
    rarity: "legendary",
  },
]

export function AchievementSystem({ userStats }: AchievementSystemProps) {
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null)
  const [filter, setFilter] = useState<"all" | "unlocked" | "locked">("all")

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "text-gray-600 bg-gray-50 border-gray-200"
      case "rare":
        return "text-blue-600 bg-blue-50 border-blue-200"
      case "epic":
        return "text-purple-600 bg-purple-50 border-purple-200"
      case "legendary":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const getRarityGlow = (rarity: string) => {
    switch (rarity) {
      case "rare":
        return "shadow-blue-200/50"
      case "epic":
        return "shadow-purple-200/50"
      case "legendary":
        return "shadow-yellow-200/50"
      default:
        return ""
    }
  }

  const filteredAchievements = mockAchievements.filter((achievement) => {
    if (filter === "unlocked") return achievement.unlocked
    if (filter === "locked") return !achievement.unlocked
    return true
  })

  const unlockedCount = mockAchievements.filter((a) => a.unlocked).length
  const totalPoints = mockAchievements.filter((a) => a.unlocked).reduce((sum, a) => sum + a.points, 0)

  return (
    <div className="space-y-6">
      {/* Achievement Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-primary">{unlockedCount}</div>
                <div className="text-sm text-muted-foreground">Achievements Unlocked</div>
              </div>
              <Trophy className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-secondary">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-secondary">{totalPoints}</div>
                <div className="text-sm text-muted-foreground">Achievement Points</div>
              </div>
              <Star className="w-8 h-8 text-secondary" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-accent">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-accent">
                  {Math.round((unlockedCount / mockAchievements.length) * 100)}%
                </div>
                <div className="text-sm text-muted-foreground">Completion Rate</div>
              </div>
              <Medal className="w-8 h-8 text-accent" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2">
        <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")}>
          All ({mockAchievements.length})
        </Button>
        <Button variant={filter === "unlocked" ? "default" : "outline"} size="sm" onClick={() => setFilter("unlocked")}>
          Unlocked ({unlockedCount})
        </Button>
        <Button variant={filter === "locked" ? "default" : "outline"} size="sm" onClick={() => setFilter("locked")}>
          Locked ({mockAchievements.length - unlockedCount})
        </Button>
      </div>

      {/* Achievement Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAchievements.map((achievement) => {
          const Icon = achievement.icon
          const progressPercentage = Math.min((achievement.progress / achievement.requirement) * 100, 100)

          return (
            <Card
              key={achievement.id}
              className={cn(
                "cursor-pointer hover:shadow-lg transition-all duration-300",
                achievement.unlocked && "ring-2 ring-primary/20",
                achievement.unlocked && getRarityGlow(achievement.rarity),
                !achievement.unlocked && "opacity-75",
              )}
              onClick={() => setSelectedAchievement(achievement)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center",
                      achievement.unlocked ? "bg-primary/10" : "bg-muted",
                    )}
                  >
                    <Icon className={cn("w-6 h-6", achievement.unlocked ? "text-primary" : "text-muted-foreground")} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium truncate">{achievement.title}</h4>
                      {achievement.unlocked && <Gift className="w-4 h-4 text-accent" />}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{achievement.description}</p>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className={getRarityColor(achievement.rarity)}>
                        {achievement.rarity}
                      </Badge>
                      <span className="text-sm font-medium text-primary">+{achievement.points} pts</span>
                    </div>
                    {!achievement.unlocked && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Progress</span>
                          <span>
                            {achievement.progress}/{achievement.requirement}
                          </span>
                        </div>
                        <Progress value={progressPercentage} className="h-2" />
                      </div>
                    )}
                    {achievement.unlocked && achievement.unlockedDate && (
                      <div className="text-xs text-muted-foreground">
                        Unlocked {new Date(achievement.unlockedDate).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Achievement Detail Modal */}
      {selectedAchievement && (
        <Dialog open={!!selectedAchievement} onOpenChange={() => setSelectedAchievement(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <div className="flex items-center gap-3 mb-2">
                <div
                  className={cn(
                    "w-16 h-16 rounded-full flex items-center justify-center",
                    selectedAchievement.unlocked ? "bg-primary/10" : "bg-muted",
                  )}
                >
                  <selectedAchievement.icon
                    className={cn("w-8 h-8", selectedAchievement.unlocked ? "text-primary" : "text-muted-foreground")}
                  />
                </div>
                <div>
                  <DialogTitle className="flex items-center gap-2">
                    {selectedAchievement.title}
                    {selectedAchievement.unlocked && <Gift className="w-5 h-5 text-accent" />}
                  </DialogTitle>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className={getRarityColor(selectedAchievement.rarity)}>
                      {selectedAchievement.rarity}
                    </Badge>
                    <span className="text-sm font-medium text-primary">+{selectedAchievement.points} points</span>
                  </div>
                </div>
              </div>
              <DialogDescription>{selectedAchievement.description}</DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              {selectedAchievement.unlocked ? (
                <div className="text-center p-4 bg-accent/10 rounded-lg">
                  <Trophy className="w-12 h-12 text-accent mx-auto mb-2" />
                  <h3 className="font-semibold text-accent">Achievement Unlocked!</h3>
                  <p className="text-sm text-muted-foreground">
                    Completed on {new Date(selectedAchievement.unlockedDate!).toLocaleDateString()}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span className="font-medium">
                      {selectedAchievement.progress}/{selectedAchievement.requirement}
                    </span>
                  </div>
                  <Progress
                    value={Math.min((selectedAchievement.progress / selectedAchievement.requirement) * 100, 100)}
                    className="h-3"
                  />
                  <p className="text-sm text-muted-foreground">
                    {selectedAchievement.requirement - selectedAchievement.progress} more to unlock this achievement
                  </p>
                </div>
              )}

              <div className="pt-4 border-t">
                <h4 className="font-medium mb-2">Category: {selectedAchievement.category}</h4>
                <p className="text-sm text-muted-foreground">
                  {selectedAchievement.category === "reporting" && "Achievements earned by submitting civic reports"}
                  {selectedAchievement.category === "engagement" &&
                    "Achievements earned through consistent community participation"}
                  {selectedAchievement.category === "impact" &&
                    "Achievements earned when your reports make a real difference"}
                  {selectedAchievement.category === "special" && "Rare achievements for exceptional civic contribution"}
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
