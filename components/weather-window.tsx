"use client"

import WindowFrame from "./window-frame"
import WeatherWidget from "./widget/weather-widget"

interface WeatherWindowProps {
  windowId: string
  x: number
  y: number
  width: number
  height: number
  zIndex: number
  isMinimized: boolean
}

export default function WeatherWindow({
  windowId,
  x,
  y,
  width,
  height,
  zIndex,
  isMinimized,
}: WeatherWindowProps) {
  return (
    <WindowFrame
      id={windowId}
      title="Weather"
      x={x}
      y={y}
      width={width}
      height={height}
      zIndex={zIndex}
      isMinimized={isMinimized}
    >
      <div className="h-full flex items-center justify-center bg-white dark:bg-slate-900">
        <WeatherWidget />
      </div>
    </WindowFrame>
  )
}