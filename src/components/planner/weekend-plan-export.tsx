"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Download, Share2, Copy, Sun, Moon, Clock, MapPin, Calendar, Smile, Heart, Zap, Star, Leaf, Image, Loader2 } from "lucide-react"
import { type ScheduledActivity } from "@/hooks/use-weekend-store"
import { type WeekendTheme } from "./weekend-theme-selector"
import html2canvas from 'html2canvas'
import { toast } from "sonner"

interface WeekendPlanExportProps {
  saturdayActivities?: ScheduledActivity[]
  sundayActivities?: ScheduledActivity[]
  fridayActivities?: ScheduledActivity[]
  mondayActivities?: ScheduledActivity[]
  thursdayActivities?: ScheduledActivity[]
  selectedTheme?: WeekendTheme | null
}

export function WeekendPlanExport({
  saturdayActivities = [],
  sundayActivities = [],
  fridayActivities = [],
  mondayActivities = [],
  thursdayActivities = [],
  selectedTheme
}: WeekendPlanExportProps) {
  const [isExporting, setIsExporting] = useState(false)
  const [generatingAction, setGeneratingAction] = useState<'download' | 'share' | null>(null)
  const [showPreview, setShowPreview] = useState(false)
  const posterRef = useRef<HTMLDivElement>(null)
  const hiddenPosterRef = useRef<HTMLDivElement>(null)

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours === 0) return `${mins}m`
    if (mins === 0) return `${hours}h`
    return `${hours}h ${mins}m`
  }

  const getMoodIcon = (mood: ScheduledActivity["mood"]) => {
    switch (mood) {
      case "happy": return "😊"
      case "relaxed": return "🍃"
      case "energetic": return "⚡"
      case "excited": return "⭐"
      case "peaceful": return "💙"
      default: return ""
    }
  }

  const generateShareableText = () => {
    // ...existing code...
    const totalActivities = (thursdayActivities?.length || 0) + (fridayActivities?.length || 0) +
      (saturdayActivities?.length || 0) + (sundayActivities?.length || 0) +
      (mondayActivities?.length || 0)
    if (totalActivities === 0) return "My weekend plan is still in the making! 🎯"

    const isLongWeekend = (thursdayActivities?.length || 0) > 0 || (fridayActivities?.length || 0) > 0 || (mondayActivities?.length || 0) > 0
    let text = `🎯 My ${isLongWeekend ? 'Long ' : ''}Weekend Plan${selectedTheme ? ` - ${selectedTheme.name}` : ""}\n\n`

    const daySections = [
      { activities: thursdayActivities, name: 'THURSDAY', icon: '📅' },
      { activities: fridayActivities, name: 'FRIDAY', icon: '🎉' },
      { activities: saturdayActivities, name: 'SATURDAY', icon: '🌞' },
      { activities: sundayActivities, name: 'SUNDAY', icon: '🌙' },
      { activities: mondayActivities, name: 'MONDAY', icon: '🎊' },
    ]

    daySections.forEach(({ activities, name, icon }) => {
      if (activities && activities.length > 0) {
        text += `${icon} ${name} (${activities.length} activities)\n`
        activities.forEach((activity, index) => {
          text += `${index + 1}. ${activity.title}`
          if (activity.startTime) text += ` at ${activity.startTime}`
          if (activity.duration) text += ` (${formatDuration(activity.duration)})`
          if (activity.mood) text += ` ${getMoodIcon(activity.mood)}`
          text += `\n`
        })
        text += `\n`
      }
    })

    text += `\n✨ Planned with WeekSync`
    return text
  }

  const generatePosterHTML = () => {
    const allActivities = [...(thursdayActivities || []), ...(fridayActivities || []),
    ...(saturdayActivities || []), ...(sundayActivities || []),
    ...(mondayActivities || [])]
    const totalDuration = allActivities.reduce((sum, activity) => sum + (activity.duration || 0), 0)
    const totalActivities = allActivities.length
    const isLongWeekend = (thursdayActivities?.length || 0) > 0 || (fridayActivities?.length || 0) > 0 || (mondayActivities?.length || 0) > 0

    // Theme colors - simplified for performance
    const themeColors = selectedTheme ? {
      bg: selectedTheme.color.includes('purple') ? '#2e1065' :
          selectedTheme.color.includes('orange') ? '#7c2d12' :
          selectedTheme.color.includes('pink') ? '#831843' :
          selectedTheme.color.includes('green') ? '#14532d' :
          '#1e3a8a',
      accent: selectedTheme.color.includes('purple') ? '#a78bfa' :
              selectedTheme.color.includes('orange') ? '#fb923c' :
              selectedTheme.color.includes('pink') ? '#f472b6' :
              selectedTheme.color.includes('green') ? '#4ade80' :
              '#60a5fa'
    } : {
      bg: '#0f172a',
      accent: '#38bdf8'
    }

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>My Weekend Plan</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&display=swap');
          
          body { 
            font-family: 'Outfit', sans-serif; 
            margin: 0; 
            padding: 0;
            background: transparent;
          }
          .poster { 
            background: ${themeColors.bg}; 
            width: 600px;
            min-height: 800px;
            padding: 0; 
            box-sizing: border-box;
            position: relative;
            color: white;
            overflow: hidden;
            display: flex;
            flex-direction: column;
          }
          
          /* Header Section */
          .header-section {
            background: rgba(0,0,0,0.2);
            padding: 40px;
            text-align: center;
            border-bottom: 1px solid rgba(255,255,255,0.1);
          }
          
          .brand-pill {
            display: inline-block;
            background: ${themeColors.accent};
            color: #000;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 16px;
          }

          .title { 
            font-size: 48px; 
            font-weight: 800; 
            line-height: 1;
            margin-bottom: 10px;
            letter-spacing: -1px;
          }
          
          .subtitle {
            font-size: 18px;
            opacity: 0.8;
            font-weight: 400;
          }

          /* Stats Grid */
          .stats-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 1px;
            background: rgba(255,255,255,0.1);
            margin-bottom: 0;
          }
          
          .stat-item {
            background: ${themeColors.bg};
            padding: 20px;
            text-align: center;
          }
          
          .stat-value {
            font-size: 24px;
            font-weight: 700;
            color: ${themeColors.accent};
          }
          
          .stat-label {
            font-size: 11px;
            text-transform: uppercase;
            opacity: 0.6;
            margin-top: 4px;
            letter-spacing: 1px;
          }

          /* Content */
          .content {
            padding: 40px;
            flex: 1;
          }

          .day-section {
            margin-bottom: 30px;
          }
          
          .day-header {
            display: flex;
            align-items: center;
            margin-bottom: 15px;
            border-bottom: 2px solid rgba(255,255,255,0.1);
            padding-bottom: 10px;
          }
          
          .day-name {
            font-size: 24px;
            font-weight: 700;
            color: white;
            flex: 1;
          }
          
          .day-icon {
            font-size: 24px;
          }

          .activity-item {
            display: flex;
            align-items: flex-start;
            margin-bottom: 12px;
            background: rgba(255,255,255,0.05);
            padding: 12px;
            border-radius: 8px;
            border-left: 3px solid ${themeColors.accent};
          }
          
          .time-col {
            min-width: 60px;
            font-size: 13px;
            font-weight: 600;
            color: ${themeColors.accent};
            padding-top: 2px;
          }
          
          .info-col {
            flex: 1;
          }
          
          .act-title {
            font-size: 15px;
            font-weight: 600;
            margin-bottom: 2px;
          }
          
          .act-meta {
            font-size: 12px;
            opacity: 0.6;
          }

          .mood-col {
            font-size: 18px;
            margin-left: 10px;
          }

          .footer {
            padding: 20px;
            text-align: center;
            font-size: 12px;
            opacity: 0.4;
            border-top: 1px solid rgba(255,255,255,0.1);
            background: rgba(0,0,0,0.1);
          }
        </style>
      </head>
      <body>
        <div class="poster">
          <div class="header-section">
            <div class="brand-pill">WeekSync Plan</div>
            <div class="title">MY WEEKEND</div>
            <div class="subtitle">${selectedTheme ? selectedTheme.name : 'Ready for the weekend'}</div>
          </div>
          
          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-value">${totalActivities}</div>
              <div class="stat-label">Activities</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">${Math.ceil(totalDuration / 60)}h</div>
              <div class="stat-label">Total Time</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">${isLongWeekend ? 'Long' : 'Std'}</div>
              <div class="stat-label">Weekend</div>
            </div>
          </div>
          
          <div class="content">
            ${thursdayActivities && thursdayActivities.length > 0 ? `
              <div class="day-section">
                <div class="day-header">
                  <div class="day-name">THURSDAY</div>
                  <div class="day-icon">📅</div>
                </div>
                ${thursdayActivities.map(activity => `
                  <div class="activity-item">
                    <div class="time-col">${activity.startTime || '--:--'}</div>
                    <div class="info-col">
                      <div class="act-title">${activity.title}</div>
                      ${activity.location ? `<div class="act-meta">📍 ${activity.location}</div>` : ''}
                    </div>
                    ${activity.mood ? `<div class="mood-col">${getMoodIcon(activity.mood)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            ` : ''}
            
            ${fridayActivities && fridayActivities.length > 0 ? `
              <div class="day-section">
                <div class="day-header">
                  <div class="day-name">FRIDAY</div>
                  <div class="day-icon">🎉</div>
                </div>
                ${fridayActivities.map(activity => `
                  <div class="activity-item">
                    <div class="time-col">${activity.startTime || '--:--'}</div>
                    <div class="info-col">
                      <div class="act-title">${activity.title}</div>
                      ${activity.location ? `<div class="act-meta">📍 ${activity.location}</div>` : ''}
                    </div>
                    ${activity.mood ? `<div class="mood-col">${getMoodIcon(activity.mood)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            ` : ''}
            
            ${saturdayActivities && saturdayActivities.length > 0 ? `
              <div class="day-section">
                <div class="day-header">
                  <div class="day-name">SATURDAY</div>
                  <div class="day-icon">🌞</div>
                </div>
                ${saturdayActivities.map(activity => `
                  <div class="activity-item">
                    <div class="time-col">${activity.startTime || '--:--'}</div>
                    <div class="info-col">
                      <div class="act-title">${activity.title}</div>
                      ${activity.location ? `<div class="act-meta">📍 ${activity.location}</div>` : ''}
                    </div>
                    ${activity.mood ? `<div class="mood-col">${getMoodIcon(activity.mood)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            ` : ''}
            
            ${sundayActivities && sundayActivities.length > 0 ? `
              <div class="day-section">
                <div class="day-header">
                  <div class="day-name">SUNDAY</div>
                  <div class="day-icon">🌙</div>
                </div>
                ${sundayActivities.map(activity => `
                  <div class="activity-item">
                    <div class="time-col">${activity.startTime || '--:--'}</div>
                    <div class="info-col">
                      <div class="act-title">${activity.title}</div>
                      ${activity.location ? `<div class="act-meta">📍 ${activity.location}</div>` : ''}
                    </div>
                    ${activity.mood ? `<div class="mood-col">${getMoodIcon(activity.mood)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            ` : ''}
            
            ${mondayActivities && mondayActivities.length > 0 ? `
              <div class="day-section">
                <div class="day-header">
                  <div class="day-name">MONDAY</div>
                  <div class="day-icon">🎊</div>
                </div>
                ${mondayActivities.map(activity => `
                  <div class="activity-item">
                    <div class="time-col">${activity.startTime || '--:--'}</div>
                    <div class="info-col">
                      <div class="act-title">${activity.title}</div>
                      ${activity.location ? `<div class="act-meta">📍 ${activity.location}</div>` : ''}
                    </div>
                    ${activity.mood ? `<div class="mood-col">${getMoodIcon(activity.mood)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>
          
          <div class="footer">
            Created with WeekSync • Your Personal Weekend Planner
          </div>
        </div>
      </body>
      </html>
    `
  }

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(generateShareableText())
      toast.success('Plan copied to clipboard!')
    } catch (err) {
      console.error('Failed to copy text:', err)
    }
  }

  const handleDownloadPoster = () => {
    setIsExporting(true)
    const html = generatePosterHTML()
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `weekend-plan-${new Date().toISOString().split('T')[0]}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    setTimeout(() => setIsExporting(false), 1000)
  }

  const handleGeneratePNG = async () => {
    // Use hidden poster ref if dialog is not open
    const targetRef = showPreview ? posterRef : hiddenPosterRef
    if (!targetRef.current) return

    setGeneratingAction('download')
    try {
      // Optimization: Use scale 1.0 for maximum speed. 
      // The hidden poster is pre-rendered, and removing expensive filters in CSS helps.
      const canvas = await html2canvas(targetRef.current, {
        backgroundColor: null,
        scale: 1.0, // Optimized for speed (was 1.5)
        useCORS: true,
        allowTaint: true,
        width: 600,
        logging: false,
        imageTimeout: 0, // No external images to wait for
      })

      // Convert canvas to blob
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = `weekend-plan-${new Date().toISOString().split('T')[0]}.png`
          document.body.appendChild(a)
          a.click()
          document.body.removeChild(a)
          URL.revokeObjectURL(url)
          toast.success('Weekend plan poster downloaded!')
        }
      }, 'image/png', 0.8) // Slightly lower quality for speed (0.8)

    } catch (error) {
      console.error('Error generating PNG:', error)
      toast.error('Failed to generate PNG. Please try again.')
    } finally {
      setGeneratingAction(null)
    }
  }

  const handleSharePNG = async () => {
    // Use hidden poster ref if dialog is not open
    const targetRef = showPreview ? posterRef : hiddenPosterRef
    if (!targetRef.current) return

    setGeneratingAction('share')
    try {
      const canvas = await html2canvas(targetRef.current, {
        backgroundColor: null,
        scale: 1.0, // Optimized for speed
        useCORS: true,
        allowTaint: true,
        width: 600,
        logging: false,
        imageTimeout: 0,
      })

      canvas.toBlob(async (blob) => {
        if (blob && navigator.share) {
          try {
            const file = new File([blob], 'weekend-plan.png', { type: 'image/png' })
            await navigator.share({
              title: 'My Weekend Plan',
              text: 'Check out my weekend plan!',
              files: [file]
            })
            toast.success('Weekend plan shared successfully!')
          } catch (error) {
            console.error('Error sharing:', error)
            // Fallback to download if share fails/cancelled
          }
        } else {
          // Fallback to download
          handleGeneratePNG()
        }
      }, 'image/png', 0.8)

    } catch (error) {
      console.error('Error generating PNG for sharing:', error)
      toast.error('Failed to share. Please try downloading instead.')
    } finally {
      setGeneratingAction(null)
    }
  }

  const handleShare = async () => {
    const text = generateShareableText()

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Weekend Plan',
          text: text,
        })
      } catch (err) {
        console.error('Error sharing:', err)
        // Fallback to copy
        handleCopyText()
      }
    } else {
      // Fallback to copy
      handleCopyText()
    }
  }

  const totalActivities = (thursdayActivities?.length || 0) + (fridayActivities?.length || 0) +
    (saturdayActivities?.length || 0) + (sundayActivities?.length || 0) +
    (mondayActivities?.length || 0)

  if (totalActivities === 0) {
    return (
      <Card
        className="opacity-50"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '16px',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
        }}
      >
        <CardContent className="p-4 text-center" style={{ color: '#7A86A8' }}>
          <Share2 className="h-8 w-8 mx-auto mb-2 opacity-50" style={{ color: '#7A86A8' }} />
          <p className="text-sm">Add activities to enable sharing</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card
      style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '16px',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
      }}
    >
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2" style={{ color: '#FFFFFF' }}>
          <Share2 className="h-5 w-5" style={{ color: '#4DD9CB' }} />
          Share Your Plan
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          onClick={handleSharePNG}
          className="w-full transition-all duration-300 hover:scale-[1.02] hover:brightness-110 hover:shadow-[0_0_25px_rgba(77,217,203,0.4)] active:scale-95"
          disabled={generatingAction !== null}
          style={{
            background: '#4DD9CB',
            color: '#0A0E27',
            border: 'none',
            borderRadius: '24px',
            fontWeight: '600',
            boxShadow: '0 4px 16px rgba(77, 217, 203, 0.2)',
            height: '48px',
            fontSize: '16px'
          }}
        >
          {generatingAction === 'share' ? (
            <Loader2 className="h-5 w-5 mr-2 animate-spin" />
          ) : (
            <Share2 className="h-5 w-5 mr-2" />
          )}
          Share Plan as Image
        </Button>

        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={handleGeneratePNG}
            disabled={generatingAction !== null}
            variant="outline"
            className="w-full transition-all duration-300 hover:bg-white/10 hover:text-white hover:border-white/20 hover:scale-[1.02] active:scale-95"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              color: '#B8C4E6',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '20px',
              fontWeight: '500'
            }}
          >
            {generatingAction === 'download' ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Download className="h-4 w-4 mr-2" />
            )}
            Download PNG
          </Button>

          <Dialog open={showPreview} onOpenChange={setShowPreview}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="w-full transition-all duration-300 hover:bg-white/10 hover:text-white hover:border-white/20 hover:scale-[1.02] active:scale-95"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  color: '#B8C4E6',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '20px',
                  fontWeight: '500'
                }}
              >
                <Image className="h-4 w-4 mr-2" />
                Preview Poster
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl" showCloseButton={false}>
              <DialogHeader>
                <DialogTitle style={{ color: '#FFFFFF' }}>Weekend Plan Poster Preview</DialogTitle>
                <DialogDescription style={{ color: '#B8C4E6' }}>
                  Preview your shareable weekend plan poster
                </DialogDescription>
              </DialogHeader>

              <div className="max-h-[80vh] overflow-y-auto bg-gradient-to-br from-slate-900 to-blue-900 p-6 rounded-lg">
                <div
                  ref={posterRef}
                  className="rounded-lg"
                  dangerouslySetInnerHTML={{ __html: generatePosterHTML().match(/<div class="poster">[\s\S]*<\/div>/)?.[0] || '' }}
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => setShowPreview(false)}
                  className="transition-all duration-200 hover:bg-white/10"
                >
                  Close
                </Button>
                <Button 
                  onClick={handleGeneratePNG} 
                  disabled={generatingAction !== null}
                  className="transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  {generatingAction === 'download' ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4 mr-2" />
                      Download PNG
                    </>
                  )}
                </Button>
                <Button 
                  onClick={handleSharePNG} 
                  disabled={generatingAction !== null}
                  className="transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  {generatingAction === 'share' ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4 mr-2" />
                      Share PNG
                    </>
                  )}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Hidden poster for direct generation */}
        <div style={{ position: 'absolute', left: '-9999px', top: '-9999px' }}>
          <div
            ref={hiddenPosterRef}
            dangerouslySetInnerHTML={{ __html: generatePosterHTML().match(/<div class="poster">[\s\S]*<\/div>/)?.[0] || '' }}
          />
        </div>
      </CardContent>
    </Card>
  )
}




