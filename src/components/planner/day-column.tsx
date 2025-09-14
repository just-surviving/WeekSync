"use client"

import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { type ScheduledActivity } from "@/hooks/use-weekend-store"
import { ActivityItem } from "./activity-item"

interface DayColumnProps {
  day: string
  activities: ScheduledActivity[]
  icon: React.ComponentType<{ className?: string }>
  title: string
  dragOverDay: string | null
  onDragOver: (e: React.DragEvent) => void
  onDragEnter: (e: React.DragEvent, day: string) => void
  onDragLeave: (e: React.DragEvent) => void
  onDrop: (e: React.DragEvent, day: string) => void
  onAddCustomActivity: (day: string) => void
  onEditActivity: (activity: ScheduledActivity) => void
  onRemoveActivity: (id: string, day: string) => void
}

export function DayColumn({
  day,
  activities,
  icon: Icon,
  title,
  dragOverDay,
  onDragOver,
  onDragEnter,
  onDragLeave,
  onDrop,
  onAddCustomActivity,
  onEditActivity,
  onRemoveActivity
}: DayColumnProps) {
  const calculateTotalDuration = (activities: ScheduledActivity[]) => {
    const total = activities.reduce((sum, activity) => sum + (activity.duration || 0), 0)
    const hours = Math.floor(total / 60)
    const mins = total % 60
    if (hours === 0) return `${mins}m`
    if (mins === 0) return `${hours}h`
    return `${hours}h ${mins}m`
  }

  return (
    <Card
      className={`flex-1 border-2 border-dashed transition-all duration-300 bg-card ${dragOverDay === day
        ? "border-primary bg-primary/10 scale-[1.02] shadow-xl border-solid"
        : "border-border hover:border-primary/50"
        }`}
      onDragOver={onDragOver}
      onDragEnter={(e) => {
        onDragEnter(e, day)
      }}
      onDragLeave={onDragLeave}
      onDrop={(e) => {
        onDrop(e, day)
      }}
      style={{
        minHeight: '500px',
        height: '500px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <CardHeader className="pb-4 flex-shrink-0">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Icon className="h-5 w-5" />
          {title}
          <Badge variant="outline" className="ml-auto">
            {activities.length} activities
          </Badge>
        </CardTitle>
        {activities.length > 0 && (
          <div className="text-sm text-muted-foreground">Total duration: {calculateTotalDuration(activities)}</div>
        )}
      </CardHeader>
      <CardContent className="space-y-3 flex-1 overflow-y-auto">
        {activities.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Icon className="h-16 w-16 mx-auto mb-4 opacity-40" />
            <p className="text-base font-medium mb-2">Drop activities here</p>
            <p className="text-sm">Drag activity cards from above</p>
            <div className="mt-4 px-4 py-2 bg-muted/50 rounded-lg text-xs inline-block">
              💡 Drag any activity card and drop it here to add to {title}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onAddCustomActivity(day)}
            >
              + Add Custom Activity
            </Button>
          </div>
        ) : (
          <>
            {activities.map((activity) => (
              <ActivityItem 
                key={`${activity.id}-${activity.day}`} 
                activity={activity} 
                day={day}
                onEdit={onEditActivity}
                onRemove={onRemoveActivity}
              />
            ))}
            <div className="pt-2 border-t border-dashed">
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => onAddCustomActivity(day)}
              >
                + Add More Activities
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
