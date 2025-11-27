"use client"

import WindowFrame from "./window-frame"
import BatteryWidget from "./widget/battery-widget"

interface BatteryWindowProps {
  windowId: string
  x: number
  y: number
  width: number
  height: number
  zIndex: number
  isMinimized: boolean
}

export default function BatteryWindow({
  windowId,
  x,
  y,
  width,
  height,
  zIndex,
  isMinimized,
}: BatteryWindowProps) {
  return (
    <WindowFrame
      id={windowId}
      title="Battery"
      x={x}
      y={y}
      width={width}
      height={height}
      zIndex={zIndex}
      isMinimized={isMinimized}
    >
      <div className="h-full flex items-center justify-center bg-white dark:bg-slate-900">
        <BatteryWidget />
      </div>
    </WindowFrame>
  )
}