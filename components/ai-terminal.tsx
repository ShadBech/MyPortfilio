"use client"

import WindowFrame from "./window-frame"
import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"

interface TerminalLine {
  type: "input" | "output" | "error"
  content: string
}

interface AITerminalProps {
  windowId: string
  x: number
  y: number
  width: number
  height: number
  zIndex: number
  isMinimized: boolean
}

export default function AITerminal({ windowId, x, y, width, height, zIndex, isMinimized }: AITerminalProps) {
  const [history, setHistory] = useState<TerminalLine[]>([
    { type: "output", content: "Welcome to Bechir's AI Terminal v1.0" },
    { type: "output", content: 'Type "help" for available commands' },
    { type: "output", content: "" },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [history])

  const handleCommand = async (cmd: string) => {
    if (!cmd.trim()) return

    setHistory((prev) => [...prev, { type: "input", content: `> ${cmd}` }])
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command: cmd }),
      })

      const data = await response.json()

      setHistory((prev) => [...prev, { type: data.type === "error" ? "error" : "output", content: data.output }])
    } catch (error) {
      setHistory((prev) => [...prev, { type: "error", content: "Failed to execute command" }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <WindowFrame
      id={windowId}
      title="AI Terminal"
      x={x}
      y={y}
      width={width}
      height={height}
      zIndex={zIndex}
      isMinimized={isMinimized}
    >
      <div className="h-full bg-black text-green-400 font-mono text-sm p-4 flex flex-col">
        <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-0.5 font-mono text-xs leading-relaxed pr-2">
          {history.map((line, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: idx * 0.02 }}
              className={`whitespace-pre-wrap break-words ${
                line.type === "input" ? "text-cyan-400" : line.type === "error" ? "text-red-400" : "text-green-400"
              }`}
            >
              {line.content}
            </motion.div>
          ))}
          {isLoading && <div className="text-green-400 animate-pulse">Loading...</div>}
        </div>

        {/* Input Line */}
        <div className="flex items-center gap-2 border-t border-green-400 pt-2 mt-2">
          <span className="text-cyan-400 flex-shrink-0">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && input.trim() && !isLoading) {
                handleCommand(input)
              }
            }}
            className="flex-1 bg-transparent outline-none text-green-400"
            placeholder="Type command..."
            disabled={isLoading}
            autoFocus
          />
        </div>
      </div>
    </WindowFrame>
  )
}
