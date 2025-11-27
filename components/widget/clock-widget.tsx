"use client"

import { useEffect, useState } from "react"
import { Clock } from "lucide-react"

export default function ClockWidget() {
  const [time, setTime] = useState({ hours: "00", minutes: "00", seconds: "00" })

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime({
        hours: String(now.getHours()).padStart(2, "0"),
        minutes: String(now.getMinutes()).padStart(2, "0"),
        seconds: String(now.getSeconds()).padStart(2, "0"),
      })
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700 w-40 h-40 flex flex-col items-center justify-center">
      <Clock className="w-8 h-8 text-slate-600 dark:text-slate-300 mb-2" />
      <div className="text-5xl font-bold font-mono text-slate-900 dark:text-white">
        {time.hours}:{time.minutes}
      </div>
      <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">Local Time</div>
    </div>
  )
}