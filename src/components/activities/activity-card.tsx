"use client"

import type React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin, GripVertical, Heart, Edit, X } from "lucide-react"
import { type Activity } from "@/hooks/use-weekend-store"

interface ActivityCardProps {
  activity: Activity
  draggedActivityId: string | null
  favorites: Set<string>
  onDragStart: (e: React.DragEvent, activity: Activity) => void
  onDragEnd: (e: React.DragEvent) => void
  onToggleFavorite: (id: string) => void
  onEdit: (activity: Activity) => void
  onDelete: (id: string) => void
  formatDuration: (minutes: number) => string
}

export function ActivityCard({
  activity,
  draggedActivityId,
  favorites,
  onDragStart,
  onDragEnd,
  onToggleFavorite,
  onEdit,
  onDelete,
  formatDuration
}: ActivityCardProps) {
  return (
    <Card
      className={`activity-card group cursor-grab active:cursor-grabbing transition-all duration-200 ${draggedActivityId === activity.id ? 'opacity-50 scale-95 border-primary' : 'hover:shadow-md hover:scale-[1.02]'
        }`}
      draggable={true}
      onDragStart={(e) => {
        console.log("🚀 Card onDragStart triggered for:", activity.title)
        onDragStart(e, activity)
      }}
      onDragEnd={(e) => {
        console.log("🏁 Card onDragEnd triggered for:", activity.title)
        onDragEnd(e)
      }}
      onMouseDown={(e) => {
        // Only log, don't prevent default to allow drag to work
        console.log("🖱️ Mouse down on draggable item:", activity.title)
      }}
      style={{
        userSelect: 'none',
        WebkitUserSelect: 'none',
        MozUserSelect: 'none',
        msUserSelect: 'none',
      }}
      tabIndex={-1}
    >
      <CardContent className="p-3">
        <div className="flex items-start gap-2">
          <div className="drag-handle flex-shrink-0 mt-0.5 p-1 cursor-grab active:cursor-grabbing">
            <GripVertical className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-medium truncate mb-1">{activity.title}</h4>
            <div className="flex items-center gap-1 mb-2">
              <Badge className="text-xs h-4 bg-muted text-muted-foreground border-0">
                {activity.category}
              </Badge>
              {activity.duration && (
                <span className="text-xs text-muted-foreground flex items-center gap-0.5">
                  <Clock className="h-2 w-2" />
                  {formatDuration(activity.duration)}
                </span>
              )}
            </div>
            {activity.description && (
              <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{activity.description}</p>
            )}
            {activity.location && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-2 w-2" />
                <span className="truncate">{activity.location}</span>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="sm"
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation()
                onToggleFavorite(activity.id)
              }}
              className={`h-6 w-6 p-0 ${favorites.has(activity.id) ? "text-red-500" : ""}`}
            >
              <Heart className={`h-2 w-2 ${favorites.has(activity.id) ? "fill-current" : ""}`} />
            </Button>
            {!activity.isPredefined && (
              <Button
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation()
                  onEdit(activity)
                }}
                className="h-6 w-6 p-0"
              >
                <Edit className="h-2 w-2" />
              </Button>
            )}
            {!activity.isPredefined && (
              <Button
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation()
                  onDelete(activity.id)
                }}
                className="h-6 w-6 p-0 hover:bg-destructive hover:text-destructive-foreground"
              >
                <X className="h-2 w-2" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
