"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { 
  Settings as SettingsIcon, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  Smartphone,
  Moon,
  Sun,
  Volume2,
  Mail,
  Eye,
  Lock,
  X,
  Calendar,
  LogOut,
  Trash2
} from "lucide-react"
import { useTheme } from "@/contexts/theme-context"
import { useSettingsStore } from "@/hooks/use-settings-store"
import { useAuth } from "@/contexts/auth-context"

interface SettingsPageProps {
  onClose?: () => void
}

export function SettingsPage({ onClose }: SettingsPageProps) {
  const { selectedTheme, setSelectedTheme } = useTheme()
  const { signOut } = useAuth()
  const { 
    notifications, 
    privacy, 
    preferences, 
    updateNotifications, 
    updatePrivacy, 
    updatePreferences,
    resetSettings
  } = useSettingsStore()

  // Local state for settings not yet in store
  const [localSettings, setLocalSettings] = useState({
    appearance: {
      fontSize: "medium",
      compactMode: false,
      animations: true
    },
    general: {
      dateFormat: "MM/DD/YYYY",
      timeFormat: "12h"
    },
    calendar: {
      googleSync: false,
      outlookSync: false,
      appleSync: false
    }
  })


  const handleNotificationChange = (key: keyof typeof notifications, value: boolean) => {
    updateNotifications({ [key]: value })
  }

  const handlePrivacyChange = (key: keyof typeof privacy, value: any) => {
    updatePrivacy({ [key]: value })
  }

  const handleAppearanceChange = (key: string, value: string | boolean) => {
    if (key === 'theme') {
      // Handle theme change via context if needed, or store
      // For now, we'll just update local state or context
      // setSelectedTheme(...) 
    } else {
      setLocalSettings(prev => ({
        ...prev,
        appearance: { ...prev.appearance, [key]: value }
      }))
    }
  }

  const handleGeneralChange = (key: string, value: string) => {
    if (key === 'language' || key === 'timezone') {
       updatePreferences({ [key]: value })
    } else {
      setLocalSettings(prev => ({
        ...prev,
        general: { ...prev.general, [key]: value }
      }))
    }
  }

  const handleCalendarChange = (key: string, value: boolean) => {
    setLocalSettings(prev => ({
      ...prev,
      calendar: { ...prev.calendar, [key]: value }
    }))
  }

  const saveSettings = () => {
    // Settings are auto-saved in store, but we can show a toast here
    console.log("Settings saved")
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
          <p className="text-muted-foreground">Customize your WeekSync experience</p>
        </div>
        {onClose && (
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-muted">
            <X className="h-6 w-6" />
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
            <CardDescription>Manage how you receive notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Email Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive updates via email</p>
              </div>
              <Switch
                checked={notifications.emailNotifications}
                onCheckedChange={(value) => handleNotificationChange("emailNotifications", value)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Push Notifications</Label>
                <p className="text-sm text-muted-foreground">Get notified on your device</p>
              </div>
              <Switch
                checked={notifications.pushNotifications}
                onCheckedChange={(value) => handleNotificationChange("pushNotifications", value)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Weekend Reminders</Label>
                <p className="text-sm text-muted-foreground">Remind me about upcoming weekends</p>
              </div>
              <Switch
                checked={notifications.weekendReminders}
                onCheckedChange={(value) => handleNotificationChange("weekendReminders", value)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Friend Requests</Label>
                <p className="text-sm text-muted-foreground">Notifications for new friend requests</p>
              </div>
              <Switch
                checked={notifications.friendRequests}
                onCheckedChange={(value) => handleNotificationChange("friendRequests", value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Privacy & Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Privacy & Security
            </CardTitle>
            <CardDescription>Control your privacy settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Profile Visibility</Label>
              <Select
                value={privacy.profileVisibility}
                onValueChange={(value) => handlePrivacyChange("profileVisibility", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="public">Public</SelectItem>
                  <SelectItem value="friends">Friends Only</SelectItem>
                  <SelectItem value="private">Private</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Show Email</Label>
                <p className="text-sm text-muted-foreground">Allow others to see your email</p>
              </div>
              <Switch
                checked={privacy.showEmail}
                onCheckedChange={(value) => handlePrivacyChange("showEmail", value)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Location Sharing</Label>
                <p className="text-sm text-muted-foreground">Share your location for better recommendations</p>
              </div>
              <Switch
                checked={privacy.showLocation}
                onCheckedChange={(value) => handlePrivacyChange("showLocation", value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Calendar Integration - NEW */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Calendar Integration
            </CardTitle>
            <CardDescription>Sync with your external calendars</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Google Calendar</Label>
                <p className="text-sm text-muted-foreground">Sync events with Google Calendar</p>
              </div>
              <Switch
                checked={localSettings.calendar.googleSync}
                onCheckedChange={(value) => handleCalendarChange("googleSync", value)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Outlook Calendar</Label>
                <p className="text-sm text-muted-foreground">Sync events with Outlook</p>
              </div>
              <Switch
                checked={localSettings.calendar.outlookSync}
                onCheckedChange={(value) => handleCalendarChange("outlookSync", value)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Apple Calendar</Label>
                <p className="text-sm text-muted-foreground">Sync events with Apple Calendar</p>
              </div>
              <Switch
                checked={localSettings.calendar.appleSync}
                onCheckedChange={(value) => handleCalendarChange("appleSync", value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Planner Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Planner Settings
            </CardTitle>
            <CardDescription>Customize your planning experience</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Week Starts On</Label>
              <Select
                value={preferences.weekStartsOn}
                onValueChange={(value) => updatePreferences({ weekStartsOn: value as "sunday" | "monday" })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monday">Monday</SelectItem>
                  <SelectItem value="sunday">Sunday</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Default View</Label>
              <Select
                value={preferences.defaultView}
                onValueChange={(value) => updatePreferences({ defaultView: value as "planner" | "activities" | "community" })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="planner">Weekend Planner</SelectItem>
                  <SelectItem value="activities">Activities</SelectItem>
                  <SelectItem value="community">Community</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              Appearance
            </CardTitle>
            <CardDescription>Customize the look and feel</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Theme</Label>
              <Select
                value={preferences.theme}
                onValueChange={(value) => {
                  updatePreferences({ theme: value as any })
                  // Also update global theme context if needed, but store might handle it
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="system">System</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="light">Light</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Font Size</Label>
              <Select
                value={localSettings.appearance.fontSize}
                onValueChange={(value) => handleAppearanceChange("fontSize", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Small</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="large">Large</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Compact Mode</Label>
                <p className="text-sm text-muted-foreground">Use less space for content</p>
              </div>
              <Switch
                checked={localSettings.appearance.compactMode}
                onCheckedChange={(value) => handleAppearanceChange("compactMode", value)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Animations</Label>
                <p className="text-sm text-muted-foreground">Enable smooth transitions</p>
              </div>
              <Switch
                checked={localSettings.appearance.animations}
                onCheckedChange={(value) => handleAppearanceChange("animations", value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* General */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SettingsIcon className="h-5 w-5" />
              General
            </CardTitle>
            <CardDescription>Basic app preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Language</Label>
              <Select
                value={preferences.language}
                onValueChange={(value) => handleGeneralChange("language", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Spanish</SelectItem>
                  <SelectItem value="fr">French</SelectItem>
                  <SelectItem value="de">German</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Timezone</Label>
              <Select
                value={preferences.timezone}
                onValueChange={(value) => handleGeneralChange("timezone", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                  <SelectItem value="America/Denver">Mountain Time</SelectItem>
                  <SelectItem value="America/Chicago">Central Time</SelectItem>
                  <SelectItem value="America/New_York">Eastern Time</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Date Format</Label>
              <Select
                value={localSettings.general.dateFormat}
                onValueChange={(value) => handleGeneralChange("dateFormat", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                  <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                  <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Time Format</Label>
              <Select
                value={localSettings.general.timeFormat}
                onValueChange={(value) => handleGeneralChange("timeFormat", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="12h">12 Hour</SelectItem>
                  <SelectItem value="24h">24 Hour</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-destructive/50 lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <LogOut className="h-5 w-5" />
              Danger Zone
            </CardTitle>
            <CardDescription>Irreversible actions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Sign Out</Label>
                <p className="text-sm text-muted-foreground">Sign out of your account</p>
              </div>
              <Button variant="outline" onClick={() => signOut()}>
                Sign Out
              </Button>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-destructive">Reset Settings</Label>
                <p className="text-sm text-muted-foreground">Reset all settings to default</p>
              </div>
              <Button variant="destructive" onClick={resetSettings}>
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Save Button */}
      <div className="flex justify-end gap-4">
        {onClose && (
          <Button variant="outline" onClick={onClose} size="lg">
            Close
          </Button>
        )}
        <Button onClick={saveSettings} size="lg">
          Save Settings
        </Button>
      </div>
    </div>
  )
}

