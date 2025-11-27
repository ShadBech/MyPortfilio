"use client"

import { useEffect, useState } from "react"
import type React from "react"
import { Rnd } from "react-rnd"
import { useDesktopStore } from "@/lib/store"

type Props = {
  id?: string
  defaultX?: number
  defaultY?: number
  defaultWidth?: number
  defaultHeight?: number
  children: React.ReactNode
  disableResizing?: boolean
}

export default function DraggableWidget({
  id,
  defaultX = 0,
  defaultY = 0,
  defaultWidth = 280,
  defaultHeight = 80,
  children,
  disableResizing = false,
}: Props) {
  const [position, setPosition] = useState({ x: defaultX, y: defaultY })
  const [size, setSize] = useState({ width: defaultWidth, height: defaultHeight })
  const [zIndex, setZIndex] = useState(10)

  const enableResizing = !disableResizing

  const handleDragStop = (_e: any, d: any) => {
    setPosition({ x: d.x, y: d.y })
  }

  const handleResizeStop = (_e: any, _direction: any, _ref: any, _delta: any, position: any) => {
    setPosition(position)
    setSize({
      width: _ref.offsetWidth,
      height: _ref.offsetHeight,
    })
  }

  const handleMouseDown = () => {
    setZIndex(9999)
  }

  return (
    <Rnd
      default={{ x: position.x, y: position.y, width: size.width, height: size.height }}
      onDragStop={handleDragStop}
      onResizeStop={handleResizeStop}
      enableResizing={enableResizing}
      bounds="window"
      style={{ zIndex }}
      onMouseDown={handleMouseDown}
    >
      <div
        id={id}
        className="draggable-widget pointer-events-auto rounded-md shadow-lg h-full w-full"
        data-test="draggable-widget"
      >
        {children}
      </div>
    </Rnd>
  )
}