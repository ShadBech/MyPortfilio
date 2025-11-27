"use client"

import { useEffect, useState } from "react"
import { useDesktopStore } from "@/lib/store"
import { motion } from "framer-motion"
import { Sun, Moon, Wifi, Volume2, Palette } from "lucide-react"
import { backgroundThemes } from "@/lib/themes"

export default function StatusBar() {
  const { isDarkMode, toggleTheme, currentBackground, setBackground } = useDesktopStore()
  const [time, setTime] = useState<string>("")
  const [batteryLevel, setBatteryLevel] = useState(85)
  const [showBackgroundMenu, setShowBackgroundMenu] = useState(false)

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const tunisiaTime = new Date(now.toLocaleString("en-US", { timeZone: "Africa/Tunis" }))
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

      const dayStr = days[tunisiaTime.getDay()]
      const monthStr = months[tunisiaTime.getMonth()]
      const dateStr = tunisiaTime.getDate()
      const timeStr = tunisiaTime.toLocaleString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })

      setTime(`${dayStr}, ${monthStr} ${dateStr} · ${timeStr}`)
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setBatteryLevel((prev) => {
        const newLevel = prev - Math.random() * 0.5
        return Math.max(5, newLevel)
      })
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div
      className={`fixed top-0 left-0 right-0 h-8 z-50 transition-colors ${
        isDarkMode ? "bg-gradient-to-b from-slate-800 to-slate-900" : "bg-gradient-to-b from-slate-100 to-slate-50"
      } backdrop-blur-md border-b ${isDarkMode ? "border-slate-700" : "border-slate-200"} flex items-center px-4 text-xs`}
    >
      {/* Left section - Menu items */}
      <div className={`flex items-center gap-4 flex-1 ${isDarkMode ? "text-slate-200" : "text-slate-700"}`}>
        <span className="font-semibold">Portfolio</span>
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Window</span>
        <span>Help</span>
      </div>

      {/* Right section - Status indicators */}
      <div className={`flex items-center gap-3 ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>
        {/* WiFi Icon */}
        <div className="flex items-center gap-1">
          <Wifi className="w-4 h-4" />
        </div>

        {/* Volume Icon */}
        <div className="flex items-center gap-1">
          <Volume2 className="w-4 h-4" />
        </div>

        {/* Battery */}
        <div className="flex items-center gap-1">
          <div className="relative w-6 h-3 border border-current rounded-sm px-1">
            <div
              className={`absolute inset-0.5 rounded-[1px] transition-colors ${
                batteryLevel > 30 ? "bg-green-500" : batteryLevel > 10 ? "bg-yellow-500" : "bg-red-500"
              }`}
              style={{ width: `${batteryLevel}%` }}
            />
          </div>
          <span>{batteryLevel.toFixed(0)}%</span>
        </div>

        <div className="relative">
          <motion.button
            onClick={() => setShowBackgroundMenu(!showBackgroundMenu)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`p-1 rounded transition-colors ${
              isDarkMode
                ? "bg-slate-700 hover:bg-slate-600 text-cyan-400"
                : "bg-slate-200 hover:bg-slate-300 text-slate-700"
            }`}
            title="Change background"
          >
            <Palette className="w-4 h-4" />
          </motion.button>

          {showBackgroundMenu && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`absolute right-0 mt-2 rounded-lg shadow-lg border ${
                isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"
              } p-2 space-y-1 z-50`}
            >
              {Object.entries(backgroundThemes).map(([key, theme]) => (
                <button
                  key={key}
                  onClick={() => {
                    setBackground(key as "default" | "monterey" | "big-sur")
                    setShowBackgroundMenu(false)
                  }}
                  className={`w-full text-left px-3 py-1 rounded text-sm transition-colors ${
                    currentBackground === key
                      ? isDarkMode
                        ? "bg-cyan-600 text-white"
                        : "bg-cyan-500 text-white"
                      : isDarkMode
                        ? "hover:bg-slate-700 text-slate-200"
                        : "hover:bg-slate-100 text-slate-700"
                  }`}
                >
                  {theme.name}
                </button>
              ))}
            </motion.div>
          )}
        </div>

        {/* Theme Toggle */}
        <motion.button
          onClick={toggleTheme}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className={`p-1 rounded transition-colors ${
            isDarkMode
              ? "bg-slate-700 hover:bg-slate-600 text-yellow-400"
              : "bg-slate-200 hover:bg-slate-300 text-slate-700"
          }`}
          title={isDarkMode ? "Light mode" : "Dark mode"}
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </motion.button>

        {/* Time */}
        <div className={`ml-2 font-semibold ${isDarkMode ? "text-slate-200" : "text-slate-800"}`}>
          {time || "Loading..."}
        </div>
      </div>
    </div>
  )
}
