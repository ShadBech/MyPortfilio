"use client"

import WindowFrame from "./window-frame"
import MusicPlayerWidget from "./widget/music-player-widget"

interface MusicWindowProps {
  windowId: string
  x: number
  y: number
  width: number
  height: number
  zIndex: number
  isMinimized: boolean
}

export default function MusicWindow({
  windowId,
  x,
  y,
  width,
  height,
  zIndex,
  isMinimized,
}: MusicWindowProps) {
  return (
    <WindowFrame
      id={windowId}
      title="Music Player"
      x={x}
      y={y}
      width={width}
      height={height}
      zIndex={zIndex}
      isMinimized={isMinimized}
    >
      <div className="h-full flex items-center justify-center bg-white dark:bg-slate-900">
        <MusicPlayerWidget />
      </div>
    </WindowFrame>
  )
}