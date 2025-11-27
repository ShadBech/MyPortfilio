"use client"

import { useEffect, useState } from "react"
import { Battery } from "lucide-react"

export default function BatteryWidget() {
  const [battery, setBattery] = useState(85)

  useEffect(() => {
    const interval = setInterval(() => {
      setBattery((prev) => {
        const newLevel = prev - Math.random() * 0.3
        return Math.max(5, newLevel)
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const getColor = () => {
    if (battery > 50) return "text-green-500"
    if (battery > 20) return "text-yellow-500"
    return "text-red-500"
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700 w-40 h-40 flex flex-col items-center justify-center">
      <Battery className={`w-12 h-12 ${getColor()}`} />
      <div className="text-3xl font-bold mt-3 text-slate-900 dark:text-white">{battery.toFixed(0)}%</div>
      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mt-4">
        <div
          className={`h-full rounded-full transition-all ${
            battery > 50 ? "bg-green-500" : battery > 20 ? "bg-yellow-500" : "bg-red-500"
          }`}
          style={{ width: `${battery}%` }}
        />
      </div>
    </div>
  )
}