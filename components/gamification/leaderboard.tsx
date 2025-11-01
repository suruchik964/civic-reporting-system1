"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Trophy, Medal, Crown, Star, TrendingUp, Users } from "lucide-react"
import { cn } from "@/lib/utils"

interface LeaderboardEntry {
  id: string
  name: string
  civicPoints: number
  reportsSubmitted: number
  issuesResolved: number
  rank: number
  previousRank?: number
  badge?: string
  isCurrentUser?: boolean
}

interface LeaderboardProps {
  timeframe: "weekly" | "monthly" | "allTime"
  onTimeframeChange: (timeframe: "weekly" | "monthly" | "allTime") => void
}

const mockLeaderboard: LeaderboardEntry[] = [
  {
    id: "1",
    name: "Sarah Chen",
    civicPoints: 2850,
    reportsSubmitted: 23,
    issuesResolved: 19,
    rank: 1,
    previousRank: 2,
    badge: "Civic Legend",
  },
  {
    id: "2",
    name: "Mike Rodriguez",
    civicPoints: 2640,
    reportsSubmitted: 21,
    issuesResolved: 18,
    rank: 2,
    previousRank: 1,
    badge: "Community Hero",
  },
  {
    id: "3",
    name: "Lisa Park",
    civicPoints: 2420,
    reportsSubmitted: 19,
    issuesResolved: 16,
    rank: 3,
    previousRank: 4,
    badge: "Pothole Protector",
  },
  {
    id: "4",
    name: "David Kim",
    civicPoints: 2180,
    reportsSubmitted: 17,
    issuesResolved: 14,
    rank: 4,
    previousRank: 3,
    badge: "Sanitation Champion",
  },
  {
    id: "5",
    name: "Emma Wilson",
    civicPoints: 1950,
    reportsSubmitted: 15,
    issuesResolved: 12,
    rank: 5,
    previousRank: 6,
    badge: "Community Helper",
  },
  {
    id: "6",
    name: "James Taylor",
    civicPoints: 1820,
    reportsSubmitted: 14,
    issuesResolved: 11,
    rank: 6,
    previousRank: 5,
    badge: "Street Guardian",
  },
  {
    id: "7",
    name: "Maria Garcia",
    civicPoints: 1680,
    reportsSubmitted: 13,
    issuesResolved: 10,
    rank: 7,
    previousRank: 8,
    badge: "Civic Contributor",
  },
  {
    id: "8",
    name: "Alex Johnson",
    civicPoints: 1540,
    reportsSubmitted: 12,
    issuesResolved: 9,
    rank: 8,
    previousRank: 7,
    badge: "Issue Spotter",
  },
  {
    id: "9",
    name: "Rachel Brown",
    civicPoints: 1420,
    reportsSubmitted: 11,
    issuesResolved: 8,
    rank: 9,
    previousRank: 10,
    badge: "Community Voice",
  },
  {
    id: "10",
    name: "Tom Anderson",
    civicPoints: 1320,
    reportsSubmitted: 10,
    issuesResolved: 7,
    rank: 10,
    previousRank: 9,
    badge: "Civic Starter",
  },
  {
    id: "current",
    name: "You",
    civicPoints: 1250,
    reportsSubmitted: 8,
    issuesResolved: 5,
    rank: 12,
    previousRank: 15,
    badge: "Pothole Protector",
    isCurrentUser: true,
  },
]

export function Leaderboard({ timeframe, onTimeframeChange }: LeaderboardProps) {
  const [showAll, setShowAll] = useState(false)

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-500" />
      case 2:
        return <Trophy className="w-5 h-5 text-gray-400" />
      case 3:
        return <Medal className="w-5 h-5 text-amber-600" />
      default:
        return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>
    }
  }

  const getRankChange = (current: number, previous?: number) => {
    if (!previous) return null
    const change = previous - current
    if (change > 0) {
      return (
        <div className="flex items-center gap-1 text-green-600">
          <TrendingUp className="w-3 h-3" />
          <span className="text-xs">+{change}</span>
        </div>
      )
    } else if (change < 0) {
      return (
        <div className="flex items-center gap-1 text-red-600">
          <TrendingUp className="w-3 h-3 rotate-180" />
          <span className="text-xs">{change}</span>
        </div>
      )
    }
    return <span className="text-xs text-muted-foreground">-</span>
  }

  const displayedEntries = showAll ? mockLeaderboard : mockLeaderboard.slice(0, 10)
  const currentUserEntry = mockLeaderboard.find((entry) => entry.isCurrentUser)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Community Leaderboard</h2>
          <p className="text-muted-foreground">See how you rank among fellow civic champions</p>
        </div>
        <Badge variant="secondary" className="flex items-center gap-1">
          <Users className="w-3 h-3" />
          {mockLeaderboard.length} Active Citizens
        </Badge>
      </div>

      {/* Timeframe Selector */}
      <div className="flex gap-2">
        <Button
          variant={timeframe === "weekly" ? "default" : "outline"}
          size="sm"
          onClick={() => onTimeframeChange("weekly")}
        >
          This Week
        </Button>
        <Button
          variant={timeframe === "monthly" ? "default" : "outline"}
          size="sm"
          onClick={() => onTimeframeChange("monthly")}
        >
          This Month
        </Button>
        <Button
          variant={timeframe === "allTime" ? "default" : "outline"}
          size="sm"
          onClick={() => onTimeframeChange("allTime")}
        >
          All Time
        </Button>
      </div>

      {/* Top 3 Podium */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            Top Performers
          </CardTitle>
          <CardDescription>
            This {timeframe === "allTime" ? "month" : timeframe.replace(/([A-Z])/g, " $1").toLowerCase()}'s civic
            champions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            {mockLeaderboard.slice(0, 3).map((entry, index) => (
              <div key={entry.id} className="text-center">
                <div className="relative mb-3">
                  <Avatar className={cn("w-16 h-16 mx-auto", index === 0 && "ring-4 ring-yellow-200")}>
                    <AvatarFallback className={cn(index === 0 && "bg-yellow-100 text-yellow-800")}>
                      {entry.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -top-2 -right-2">{getRankIcon(entry.rank)}</div>
                </div>
                <h4 className="font-medium">{entry.name}</h4>
                <p className="text-sm text-muted-foreground">{entry.civicPoints} points</p>
                {entry.badge && (
                  <Badge variant="outline" className="mt-1 text-xs">
                    {entry.badge}
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Full Leaderboard */}
      <Card>
        <CardHeader>
          <CardTitle>Full Rankings</CardTitle>
          <CardDescription>Complete leaderboard with detailed stats</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="space-y-1">
            {displayedEntries.map((entry) => (
              <div
                key={entry.id}
                className={cn(
                  "flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors",
                  entry.isCurrentUser && "bg-primary/5 border-l-4 border-l-primary",
                )}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="flex items-center justify-center w-8">{getRankIcon(entry.rank)}</div>
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className={cn(entry.isCurrentUser && "bg-primary/10 text-primary")}>
                      {entry.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className={cn("font-medium truncate", entry.isCurrentUser && "text-primary")}>
                        {entry.name}
                      </h4>
                      {entry.isCurrentUser && <Badge variant="secondary">You</Badge>}
                    </div>
                    {entry.badge && (
                      <Badge variant="outline" className="text-xs mt-1">
                        <Star className="w-3 h-3 mr-1" />
                        {entry.badge}
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm">
                  <div className="text-center">
                    <div className="font-bold text-primary">{entry.civicPoints}</div>
                    <div className="text-muted-foreground">Points</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold">{entry.reportsSubmitted}</div>
                    <div className="text-muted-foreground">Reports</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-accent">{entry.issuesResolved}</div>
                    <div className="text-muted-foreground">Resolved</div>
                  </div>
                  <div className="text-center min-w-12">{getRankChange(entry.rank, entry.previousRank)}</div>
                </div>
              </div>
            ))}
          </div>

          {!showAll && mockLeaderboard.length > 10 && (
            <div className="p-4 border-t">
              <Button variant="outline" onClick={() => setShowAll(true)} className="w-full">
                Show All Rankings ({mockLeaderboard.length} total)
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Current User Highlight */}
      {currentUserEntry && currentUserEntry.rank > 10 && !showAll && (
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8">{getRankIcon(currentUserEntry.rank)}</div>
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {currentUserEntry.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-medium text-primary">Your Ranking</h4>
                  <p className="text-sm text-muted-foreground">{currentUserEntry.civicPoints} civic points</p>
                </div>
              </div>
              <div className="text-right">{getRankChange(currentUserEntry.rank, currentUserEntry.previousRank)}</div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
