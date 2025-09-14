"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin, Calendar, X, Smile, Leaf, Zap, Star, Heart } from "lucide-react"
import { type ScheduledActivity } from "@/hooks/use-weekend-store"

interface ActivityItemProps {
  activity: ScheduledActivity
  day: string
  onEdit: (activity: ScheduledActivity) => void
  onRemove: (id: string, day: string) => void
}

export function ActivityItem({ activity, day, onEdit, onRemove }: ActivityItemProps) {
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours === 0) return `${mins}m`
    if (mins === 0) return `${hours}h`
    return `${hours}h ${mins}m`
  }

  const getMoodIcon = (mood: ScheduledActivity["mood"]) => {
    const iconProps = { className: "h-3 w-3" }
    switch (mood) {
      case "happy": return <Smile {...iconProps} />
      case "relaxed": return <Leaf {...iconProps} />
      case "energetic": return <Zap {...iconProps} />
      case "excited": return <Star {...iconProps} />
      case "peaceful": return <Heart {...iconProps} />
      default: return null
    }
  }

  const getMoodColor = (mood: ScheduledActivity["mood"]) => {
    switch (mood) {
      case "happy": return "text-yellow-600 bg-yellow-100"
      case "relaxed": return "text-green-600 bg-green-100"
      case "energetic": return "text-red-600 bg-red-100"
      case "excited": return "text-purple-600 bg-purple-100"
      case "peaceful": return "text-blue-600 bg-blue-100"
      default: return "text-gray-600 bg-gray-100"
    }
  }

  return (
    <Card className="glass-card group scale-in relative">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1 pr-6">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <h4 className="font-medium text-sm">{activity.title}</h4>
              <Badge className="text-xs bg-muted text-muted-foreground border-0 rounded-md">
                {activity.category}
              </Badge>
              {activity.activityType && (
                <Badge variant="outline" className="text-xs capitalize bg-muted text-muted-foreground border-0 rounded-md">
                  {activity.activityType}
                </Badge>
              )}
            </div>
            {activity.description && (
              <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{activity.description}</p>
            )}
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              {activity.duration && (
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatDuration(activity.duration)}
                </div>
              )}
              {activity.location && (
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {activity.location}
                </div>
              )}
              {activity.startTime && (
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {activity.startTime}
                </div>
              )}
              {activity.mood && (
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${getMoodColor(activity.mood)}`}>
                  {getMoodIcon(activity.mood)}
                  <span className="capitalize text-xs">{activity.mood}</span>
                </div>
              )}
            </div>
          </div>
          <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button size="sm" variant="ghost" onClick={() => onEdit(activity)} className="h-8 w-8 p-0">
              <Calendar className="h-3 w-3" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onRemove(activity.id, day)}
              className="h-8 w-8 p-0 hover:bg-destructive hover:text-destructive-foreground"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
