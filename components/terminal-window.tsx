"use client"

import WindowFrame from "./window-frame"
import { useState, useRef, useEffect } from "react"

interface TerminalWindowProps {
  windowId: string
  x: number
  y: number
  width: number
  height: number
  zIndex: number
  isMinimized: boolean
}

export default function TerminalWindow({ windowId, x, y, width, height, zIndex, isMinimized }: TerminalWindowProps) {
  const [history, setHistory] = useState<{ type: "input" | "output"; content: string }[]>([
    { type: "output", content: 'Terminal v1.0 - Type "help" for commands' },
  ])
  const [input, setInput] = useState("")
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [history])

  const handleCommand = (cmd: string) => {
    setHistory((prev) => [...prev, { type: "input", content: `> ${cmd}` }])

    let response = ""
    const command = cmd.toLowerCase().trim()

    if (command === "help") {
      response =
        "Available commands:\n  help - Show this message\n  clear - Clear terminal\n  about - About me\n  projects - List projects"
    } else if (command === "clear") {
      setHistory([])
      setInput("")
      return
    } else if (command === "about") {
      response = "Bechir Ben Salem - Full-Stack Developer\nMERN Stack • React • Node.js\nBased in Tunisia"
    } else if (command === "projects") {
      response = "Event Platform • Team Control • YouTube Extension\nWeather App • Steganography Tool"
    } else {
      response = `Command not found: ${cmd}`
    }

    setHistory((prev) => [...prev, { type: "output", content: response }])
    setInput("")
  }

  return (
    <WindowFrame
      id={windowId}
      title="Terminal"
      x={x}
      y={y}
      width={width}
      height={height}
      zIndex={zIndex}
      isMinimized={isMinimized}
    >
      <div className="h-full bg-black text-green-400 font-mono text-sm p-4 flex flex-col">
        <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-1 font-mono text-xs">
          {history.map((item, idx) => (
            <div key={idx} className={item.type === "input" ? "text-cyan-400" : "text-green-400"}>
              {item.content.split("\n").map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t border-green-400 pt-2 mt-2">
          <span className="text-cyan-400">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && input.trim()) {
                handleCommand(input)
              }
            }}
            className="flex-1 bg-transparent outline-none text-green-400"
            autoFocus
          />
        </div>
      </div>
    </WindowFrame>
  )
}
