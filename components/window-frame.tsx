"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useState, useRef, useEffect } from "react"
import { useDesktopStore } from "@/lib/store"

interface WindowFrameProps {
  id: string
  title: string
  x: number
  y: number
  width: number
  height: number
  zIndex: number
  isMinimized: boolean
  children: React.ReactNode
  onClose?: () => void
}

export default function WindowFrame({
  id,
  title,
  x,
  y,
  width,
  height,
  zIndex,
  isMinimized,
  children,
  onClose,
}: WindowFrameProps) {
  const { focusWindow, updateWindowPosition, updateWindowSize, minimizeWindow, closeWindow } = useDesktopStore()
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [isResizing, setIsResizing] = useState(false)
  const windowRef = useRef<HTMLDivElement>(null)

  const handleTitleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest(".window-control")) return

    setIsDragging(true)
    focusWindow(id)

    if (windowRef.current) {
      const rect = windowRef.current.getBoundingClientRect()
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }
  }

  useEffect(() => {
    if (!isDragging) return

    const handleMouseMove = (e: MouseEvent) => {
      updateWindowPosition(id, e.clientX - dragOffset.x, e.clientY - dragOffset.y)
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("mouseup", handleMouseUp)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isDragging, dragOffset, id, updateWindowPosition])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (id !== useDesktopStore.getState().focusedWindowId) return

      if (e.key === "Escape") {
        closeWindow(id)
      } else if ((e.metaKey || e.ctrlKey) && e.key === "m") {
        e.preventDefault()
        minimizeWindow(id)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [id, closeWindow, minimizeWindow])

  if (isMinimized) return null

  return (
    <motion.div
      ref={windowRef}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      style={{
        position: "fixed",
        left: x,
        top: y,
        width,
        height,
        zIndex,
      }}
      className="bg-white dark:bg-slate-900 rounded-lg shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700"
    >
      {/* macOS Title Bar */}
      <div
        onMouseDown={handleTitleMouseDown}
        className="h-8 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-900 border-b border-slate-200 dark:border-slate-700 flex items-center px-3 gap-2 cursor-move select-none hover:bg-slate-100"
      >
        {/* Window Controls */}
        <div className="flex gap-2">
          <button
            onClick={() => {
              closeWindow(id)
              onClose?.()
            }}
            className="window-control w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors"
            title="Close"
          />
          <button
            onClick={() => minimizeWindow(id)}
            className="window-control w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors"
            title="Minimize"
          />
          <button
            onClick={() => {
              updateWindowSize(id, window.innerWidth - 20, window.innerHeight - 52)
              updateWindowPosition(id, 10, 42)
            }}
            className="window-control w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors"
            title="Maximize"
          />
        </div>

        {/* Title */}
        <span className="flex-1 text-xs font-semibold text-slate-700 dark:text-slate-200 text-center">{title}</span>

        {/* Spacer for centering */}
        <div className="w-12" />
      </div>

      {/* Content */}
      <div className="w-full h-[calc(100%-32px)] overflow-auto">{children}</div>
    </motion.div>
  )
}
