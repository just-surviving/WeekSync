"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, MapPin, Cloud, Calendar, Lightbulb, ExternalLink, Plus } from "lucide-react"

interface GeminiRecommendation {
  id: string
  title: string
  description: string
  category: string
  location: string
  weather_condition: string
  estimated_duration: string
  cost_range: string
  difficulty: "Easy" | "Medium" | "Hard"
  best_time: string
  tips: string[]
  image_url?: string
}


interface GeminiRecommendationsProps {
  userLocation: {
    city: string
    country: string
    coordinates: { lat: number; lng: number }
  }
  weatherData: {
    temperature: number
    description: string
    humidity: number
    windSpeed: number
  }
  onRecommendationSelect: (recommendation: GeminiRecommendation) => void
  onAddToPlanner?: (recommendation: GeminiRecommendation, day: "saturday" | "sunday") => void
}

export function GeminiRecommendations({
  userLocation,
  weatherData,
  onRecommendationSelect,
  onAddToPlanner
}: GeminiRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<GeminiRecommendation[]>([])
  const [loading, setLoading] = useState(false)
  const [usingMockData, setUsingMockData] = useState(false)

  useEffect(() => {
    if (userLocation.city && weatherData.description) {
      fetchGeminiRecommendations()
    }
  }, [userLocation, weatherData])

  const fetchGeminiRecommendations = async () => {
    setLoading(true)
    try {
      // Call backend API route
      const response = await fetch('/api/gemini/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userLocation,
          weatherData
        })
      })

      const data = await response.json()
      
      if (data.recommendations && data.recommendations.length > 0) {
        console.log('✅ Received', data.recommendations.length, 'recommendations')
        // Check if these are mock recommendations
        if (data.recommendations[0].id && data.recommendations[0].id.startsWith('mock_')) {
          setUsingMockData(true)
        } else {
          setUsingMockData(false)
        }
        
        // Ensure even number of recommendations (up to 10)
        let processedRecs = data.recommendations.slice(0, 10)
        if (processedRecs.length % 2 !== 0) {
          processedRecs = processedRecs.slice(0, processedRecs.length - 1)
        }
        setRecommendations(processedRecs)
      } else {
        setUsingMockData(true)
        setRecommendations(getMockRecommendations())
      }
    } catch (error) {
      console.error('Error fetching Gemini recommendations:', error)
      setUsingMockData(true)
      setRecommendations(getMockRecommendations())
    } finally {
      setLoading(false)
    }
  }


  const getMockRecommendations = (): GeminiRecommendation[] => {
    const isRainy = weatherData?.description?.toLowerCase().includes('rain')
    const isCold = weatherData?.temperature < 10
    const isHot = weatherData?.temperature > 25
    const isSunny = weatherData?.description?.toLowerCase().includes('sun') || weatherData?.description?.toLowerCase().includes('clear')

    const baseRecommendations: GeminiRecommendation[] = [
      {
        id: "gem-1",
        title: "Local Museum Visit",
        description: "Explore the cultural heritage and history of your city",
        category: "cultural",
        location: `${userLocation?.city || 'Local'} Museum`,
        weather_condition: "any",
        estimated_duration: "2-3 hours",
        cost_range: "$10-20",
        difficulty: "Easy",
        best_time: "Morning",
        tips: ["Check opening hours", "Bring camera", "Wear comfortable shoes"]
      },
      {
        id: "gem-2",
        title: "Coffee Shop Reading",
        description: "Relax with a good book and local coffee",
        category: "indoor",
        location: "Local Coffee Shop",
        weather_condition: "any",
        estimated_duration: "1-2 hours",
        cost_range: "$5-15",
        difficulty: "Easy",
        best_time: "Afternoon",
        tips: ["Bring your own book", "Find a quiet corner", "Try local coffee"]
      }
    ]

    if (isRainy) {
      baseRecommendations.unshift({
        id: "gem-rainy",
        title: "Indoor Art Gallery",
        description: "Perfect rainy day activity to explore local art",
        category: "cultural",
        location: `${userLocation?.city || 'Local'} Art Gallery`,
        weather_condition: "rainy",
        estimated_duration: "2-3 hours",
        cost_range: "$5-15",
        difficulty: "Easy",
        best_time: "Afternoon",
        tips: ["Bring umbrella", "Check for special exhibitions", "Take your time"]
      })
    }

    if (isSunny && !isCold) {
      baseRecommendations.unshift({
        id: "gem-sunny",
        title: "City Park Walk",
        description: "Enjoy the beautiful weather with a leisurely walk",
        category: "outdoor",
        location: `${userLocation?.city || 'Local'} Central Park`,
        weather_condition: "sunny",
        estimated_duration: "1-2 hours",
        cost_range: "Free",
        difficulty: "Easy",
        best_time: "Morning",
        tips: ["Bring water", "Wear sunscreen", "Take photos"]
      })
    }

    if (isCold) {
      baseRecommendations.unshift({
        id: "gem-cold",
        title: "Cozy Library Visit",
        description: "Warm up with books and quiet reading",
        category: "indoor",
        location: `${userLocation?.city || 'Local'} Public Library`,
        weather_condition: "cold",
        estimated_duration: "2-4 hours",
        cost_range: "Free",
        difficulty: "Easy",
        best_time: "Afternoon",
        tips: ["Bring warm clothes", "Find a quiet spot", "Check out local history section"]
      })
    }

    // Ensure we return an even number of recommendations (up to 10)
    const slicedRecommendations = baseRecommendations.slice(0, 10)
    // If odd number, remove the last one to make it even
    if (slicedRecommendations.length % 2 !== 0) {
      return slicedRecommendations.slice(0, slicedRecommendations.length - 1)
    }
    return slicedRecommendations
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "outdoor": return "🌳"
      case "indoor": return "🏠"
      case "cultural": return "🎨"
      case "food": return "🍽️"
      case "entertainment": return "🎭"
      default: return "⭐"
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "bg-green-100 text-green-800"
      case "Medium": return "bg-yellow-100 text-yellow-800"
      case "Hard": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case "sunny": return "☀️"
      case "rainy": return "🌧️"
      case "cloudy": return "☁️"
      case "cold": return "❄️"
      case "hot": return "🔥"
      default: return "🌤️"
    }
  }

  return (
    <div className="space-y-6">

      {/* AI Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI-Powered Recommendations
            <Badge variant="outline" className="ml-auto">
              {usingMockData ? "Demo Data" : "Powered by Gemini"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="text-sm text-muted-foreground mt-2">
                Gemini is analyzing your location and weather...
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                {userLocation && (
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {userLocation.city}, {userLocation.country}
                  </div>
                )}
                {weatherData && (
                  <div className="flex items-center gap-1">
                    <Cloud className="h-4 w-4" />
                    {weatherData.description}, {weatherData.temperature}°C
                  </div>
                )}
              </div>

              {usingMockData && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                  <div className="flex items-center gap-2 text-yellow-800">
                    <Lightbulb className="h-4 w-4" />
                    <span className="text-sm font-medium">Demo Mode</span>
                  </div>
                  <p className="text-xs text-yellow-700 mt-1">
                    To get personalized AI recommendations, add your Gemini API key to enable real-time suggestions.
                  </p>
                </div>
              )}

              {recommendations.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {recommendations.map((recommendation) => (
                    <Card
                      key={recommendation.id}
                      className="hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-[1.02] overflow-hidden flex flex-col"
                      onClick={() => onRecommendationSelect(recommendation)}
                    >
                      <CardContent className="p-4 flex flex-col flex-1">
                        <div className="flex items-start justify-between mb-3 gap-2">
                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <span className="text-lg flex-shrink-0">{getCategoryIcon(recommendation.category)}</span>
                            <h5 className="font-medium truncate">{recommendation.title}</h5>
                          </div>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="flex-shrink-0"
                            onClick={(e) => {
                              e.stopPropagation()
                              const query = encodeURIComponent(`${recommendation.title} ${recommendation.location}`)
                              window.open(`https://www.google.com/search?q=${query}`, '_blank')
                            }}
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </div>

                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2 break-words">{recommendation.description}</p>

                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground min-w-0">
                            <MapPin className="h-3 w-3 flex-shrink-0" />
                            <span className="truncate">{recommendation.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
                            <span className="flex-shrink-0">{getWeatherIcon(recommendation.weather_condition)}</span>
                            <span className="break-words">Best for: {recommendation.weather_condition} weather</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs flex-wrap">
                            <Badge variant="outline" className="text-xs whitespace-nowrap">
                              {recommendation.estimated_duration}
                            </Badge>
                            <Badge variant="outline" className="text-xs whitespace-nowrap">
                              {recommendation.cost_range}
                            </Badge>
                            <Badge className={`text-xs whitespace-nowrap ${getDifficultyColor(recommendation.difficulty)}`}>
                              {recommendation.difficulty}
                            </Badge>
                          </div>
                          {recommendation.tips.length > 0 && (
                            <div className="mt-2">
                              <p className="text-xs font-medium text-muted-foreground mb-1">💡 Tips:</p>
                              <ul className="text-xs text-muted-foreground space-y-1">
                                {recommendation.tips.slice(0, 2).map((tip, index) => (
                                  <li key={index} className="flex items-start gap-1 min-w-0">
                                    <span className="text-primary flex-shrink-0">•</span>
                                    <span className="break-words">{tip}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        {/* Add to Planner Buttons - Always at bottom */}
                        {onAddToPlanner && (
                          <div className="mt-auto pt-3 border-t border-border/50">
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  onAddToPlanner(recommendation, "saturday")
                                }}
                                className="flex-1 text-xs"
                              >
                                <Plus className="h-3 w-3 mr-1" />
                                Add to Saturday
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  onAddToPlanner(recommendation, "sunday")
                                }}
                                className="flex-1 text-xs"
                              >
                                <Plus className="h-3 w-3 mr-1" />
                                Add to Sunday
                              </Button>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Lightbulb className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No recommendations available</p>
                  <p className="text-sm">Try refreshing or check your location settings</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
