"use client"

import WindowFrame from "./window-frame"
import ClockWidget from "./widget/clock-widget"

interface ClockWindowProps {
  windowId: string
  x: number
  y: number
  width: number
  height: number
  zIndex: number
  isMinimized: boolean
}

export default function ClockWindow({
  windowId,
  x,
  y,
  width,
  height,
  zIndex,
  isMinimized,
}: ClockWindowProps) {
  return (
    <WindowFrame
      id={windowId}
      title="Clock"
      x={x}
      y={y}
      width={width}
      height={height}
      zIndex={zIndex}
      isMinimized={isMinimized}
    >
      <div className="h-full flex items-center justify-center bg-white dark:bg-slate-900">
        <ClockWidget />
      </div>
    </WindowFrame>
  )
}