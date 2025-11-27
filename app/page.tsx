"use client"
import { useState, useEffect } from "react"
import { useDesktopStore } from "@/lib/store"
import { motion, AnimatePresence } from "framer-motion"
import StatusBar from "@/components/status-bar"
import Spotlight from "@/components/spotlight"
import FinderWindow from "@/components/finder-window"
import AITerminal from "@/components/ai-terminal"
import BatteryWindow from "@/components/battery-window"
import WeatherWindow from "@/components/weather-window"
import MusicWindow from "@/components/music-window"
import ClockWindow from "@/components/clock-window"
import LoadingScreen from "@/components/loading-screen"
import DesktopIcon from "@/components/desktop-icon"
import ProfileModal from "@/components/profile-modal"
import ProfileCard from "@/components/profile-card"
import GithubIcon from "@/components/github-icon"
import LinkedInIcon from "@/components/linkedin-icon"
import { backgroundThemes } from "@/lib/themes"

export default function Home() {
  const { windows, isDarkMode, currentBackground } = useDesktopStore()
  const [isLoading, setIsLoading] = useState(true)
  const [activeModal, setActiveModal] = useState<string | null>(null)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)
    
    return () => {
      clearTimeout(timer)
    }
  }, [])

  if (!isMounted) return null

  const desktopItems = [
    {
      id: "projects",
      name: "My Projects",
      icon: "📁",
      color: "from-yellow-300 to-yellow-500",
    },
    {
      id: "resume",
      name: "Resume.pdf",
      icon: "📄",
      color: "from-slate-200 to-slate-400",
    },
  ]

  const theme = backgroundThemes[currentBackground]
  const backgroundClass = isDarkMode ? theme.darkBackground : theme.background

  return (
    <>
      {isLoading && <LoadingScreen />}

      {isDarkMode && <div className="fixed inset-0 bg-black dark:hidden" />}

      <div className={`relative w-full h-screen overflow-hidden transition-all duration-500 ${backgroundClass}`}>
        {/* macOS Menu Bar */}
        <div className="absolute top-0 left-0 right-0 h-8 bg-black/30 backdrop-blur-md flex items-center px-4 text-white text-xs border-b border-white/10">
          <div className="flex items-center gap-4 flex-1">
            <span>Portfolio</span>
            <span>File</span>
            <span>Edit</span>
            <span>View</span>
            <span>Window</span>
            <span>Help</span>
          </div>
          <div className="text-right text-xs">Tue, Nov 18 · 1:33 PM</div>
        </div>

        {/* Status Bar */}
        <StatusBar />

        {/* Spotlight Search */}
        <Spotlight />

        {/* Desktop Content */}
        <div className="pt-8 p-6 h-screen overflow-auto flex flex-col gap-12">
          {/* Profile Card */}
          <ProfileCard />

          {/* Desktop Icons */}
          <div className="p-6 h-screen overflow-auto flex flex-col items-center justify-center gap-12">
            {desktopItems.map((item) => (
              <DesktopIcon
                key={item.id}
                name={item.name}
                icon={item.icon}
                color={item.color}
                onClick={() => setActiveModal(item.id)}
              />
            ))}
          </div>
        </div>

        {/* Windows */}
        <AnimatePresence>
          {windows.map((window) => {
            if (window.id === "finder") {
              return (
                <FinderWindow
                  key={window.id}
                  windowId={window.id}
                  x={window.x}
                  y={window.y}
                  width={window.width}
                  height={window.height}
                  zIndex={window.zIndex}
                  isMinimized={window.isMinimized}
                />
              )
            } else if (window.id === "terminal") {
              return (
                <AITerminal
                  key={window.id}
                  windowId={window.id}
                  x={window.x}
                  y={window.y}
                  width={window.width}
                  height={window.height}
                  zIndex={window.zIndex}
                  isMinimized={window.isMinimized}
                />
              )
            } else if (window.id === "battery") {
              return (
                <BatteryWindow
                  key={window.id}
                  windowId={window.id}
                  x={window.x}
                  y={window.y}
                  width={window.width}
                  height={window.height}
                  zIndex={window.zIndex}
                  isMinimized={window.isMinimized}
                />
              )
            } else if (window.id === "weather") {
              return (
                <WeatherWindow
                  key={window.id}
                  windowId={window.id}
                  x={window.x}
                  y={window.y}
                  width={window.width}
                  height={window.height}
                  zIndex={window.zIndex}
                  isMinimized={window.isMinimized}
                />
              )
            } else if (window.id === "music") {
              return (
                <MusicWindow
                  key={window.id}
                  windowId={window.id}
                  x={window.x}
                  y={window.y}
                  width={window.width}
                  height={window.height}
                  zIndex={window.zIndex}
                  isMinimized={window.isMinimized}
                />
              )
            } else if (window.id === "clock") {
              return (
                <ClockWindow
                  key={window.id}
                  windowId={window.id}
                  x={window.x}
                  y={window.y}
                  width={window.width}
                  height={window.height}
                  zIndex={window.zIndex}
                  isMinimized={window.isMinimized}
                />
              )
            }
            return null
          })}
        </AnimatePresence>

        {/* Dock Navigation */}
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.3 }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40"
        >
          <div
            className={`flex items-center gap-3 px-4 py-2 rounded-full backdrop-blur-xl border ${
              isDarkMode ? "bg-slate-800/80 border-slate-700" : "bg-white/80 border-white/20"
            } shadow-xl`}
          >
            <button
              onClick={() =>
                useDesktopStore.getState().openWindow({
                  id: "finder",
                  title: "Finder",
                  x: 100,
                  y: 100,
                  width: 800,
                  height: 600,
                })
              }
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              title="Open Finder"
            >
              📁
            </button>

            <button
              onClick={() =>
                useDesktopStore.getState().openWindow({
                  id: "terminal",
                  title: "Terminal",
                  x: 150,
                  y: 150,
                  width: 700,
                  height: 500,
                })
              }
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              title="Open Terminal"
            >
              ⌨️
            </button>

            <button
              onClick={() =>
                useDesktopStore.getState().openWindow({
                  id: "battery",
                  title: "Battery",
                  x: 100,
                  y: 100,
                  width: 240,
                  height: 260,
                })
              }
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              title="Battery"
            >
              🔋
            </button>

            <button
              onClick={() =>
                useDesktopStore.getState().openWindow({
                  id: "weather",
                  title: "Weather",
                  x: 150,
                  y: 150,
                  width: 240,
                  height: 260,
                })
              }
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              title="Weather"
            >
              🌤️
            </button>

            <button
              onClick={() =>
                useDesktopStore.getState().openWindow({
                  id: "music",
                  title: "Music",
                  x: 200,
                  y: 200,
                  width: 280,
                  height: 320,
                })
              }
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              title="Music"
            >
              🎵
            </button>

            <button
              onClick={() =>
                useDesktopStore.getState().openWindow({
                  id: "clock",
                  title: "Clock",
                  x: 250,
                  y: 100,
                  width: 240,
                  height: 260,
                })
              }
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              title="Clock"
            >
              🕐
            </button>

            <a
              href="https://github.com/ShadBech"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              title="GitHub"
            >
              <GithubIcon />
            </a>

            <a
              href="mailto:bechirslm004@gmail.com"
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              title="Email"
            >
              ✉️
            </a>

            <a
              href="https://www.linkedin.com/in/bechir-ben-salem-089906275"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              title="LinkedIn"
            >
              <LinkedInIcon />
            </a>
          </div>
        </motion.div>

        {/* Modals */}
        {activeModal && <ProfileModal id={activeModal} onClose={() => setActiveModal(null)} />}
      </div>
    </>
  )
}