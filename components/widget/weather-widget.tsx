"use client"

import { useEffect, useState } from "react"
import { Cloud, CloudRain, Sun } from "lucide-react"

interface WeatherData {
  temp: number
  condition: string
  icon: string
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData>({
    temp: 22,
    condition: "Partly Cloudy",
    icon: "cloud",
  })

  useEffect(() => {
    // Mock weather data for Tunisia
    const conditions = [
      { temp: 28, condition: "Sunny", icon: "sun" },
      { temp: 24, condition: "Partly Cloudy", icon: "cloud" },
      { temp: 20, condition: "Rainy", icon: "rain" },
    ]
    const random = conditions[Math.floor(Math.random() * conditions.length)]
    setWeather(random)
  }, [])

  const getIcon = () => {
    switch (weather.icon) {
      case "sun":
        return <Sun className="w-8 h-8 text-yellow-500" />
      case "cloud":
        return <Cloud className="w-8 h-8 text-slate-400" />
      case "rain":
        return <CloudRain className="w-8 h-8 text-blue-500" />
      default:
        return <Cloud className="w-8 h-8 text-slate-400" />
    }
  }

  return (
    <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl p-6 shadow-lg border border-blue-300 w-40 h-40 flex flex-col items-center justify-center text-white">
      {getIcon()}
      <div className="text-3xl font-bold mt-2">{weather.temp}°</div>
      <div className="text-xs font-semibold mt-2 text-center opacity-90">{weather.condition}</div>
      <div className="text-xs opacity-75 mt-1">Tunis</div>
    </div>
  )
}