"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useDesktopStore } from "@/lib/store"
import { Search, X } from "lucide-react"

interface SearchResult {
  id: string
  title: string
  description: string
  type: "project" | "skill" | "action"
  icon: string
}

export default function Spotlight() {
  const { isSpotlightOpen, closeSpotlight, openWindow } = useDesktopStore()
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isSpotlightOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
      setQuery("")
      setSelectedIndex(0)
    }
  }, [isSpotlightOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.code === "Space") {
        e.preventDefault()
        if (isSpotlightOpen) {
          closeSpotlight()
        } else {
          useDesktopStore.getState().openSpotlight()
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isSpotlightOpen, closeSpotlight])

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      setSelectedIndex(0)
      return
    }

    const fetchResults = async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
        const data = await res.json()
        setResults(data)
        setSelectedIndex(0)
      } catch (error) {
        console.error("Search error:", error)
      }
    }

    const timer = setTimeout(fetchResults, 300)
    return () => clearTimeout(timer)
  }, [query])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isSpotlightOpen) return

      switch (e.key) {
        case "Escape":
          closeSpotlight()
          break
        case "ArrowDown":
          e.preventDefault()
          setSelectedIndex((prev) => (prev + 1) % Math.max(1, results.length))
          break
        case "ArrowUp":
          e.preventDefault()
          setSelectedIndex((prev) => (prev - 1 + Math.max(1, results.length)) % Math.max(1, results.length))
          break
        case "Enter":
          e.preventDefault()
          if (results[selectedIndex]) {
            handleSelect(results[selectedIndex])
          }
          break
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isSpotlightOpen, results, selectedIndex, closeSpotlight])

  const handleSelect = (result: SearchResult) => {
    if (result.type === "action") {
      if (result.id === "resume-download") {
        window.open("/resume.pdf", "_blank")
      } else if (result.id === "github") {
        window.open("https://github.com/ShadBech", "_blank")
      } else if (result.id === "linkedin") {
        window.open("https://www.linkedin.com/in/bechir-ben-salem-089906275", "_blank")
      }
    } else if (result.type === "project") {
      openWindow({
        id: `project-${result.id}`,
        title: result.title,
        x: 100,
        y: 100,
        width: 600,
        height: 500,
      })
    }
    closeSpotlight()
  }

  return (
    <AnimatePresence>
      {isSpotlightOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSpotlight}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-2xl z-50"
          >
            <div className="bg-white dark:bg-slate-900 rounded-lg shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
              {/* Search Input */}
              <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center gap-3">
                <Search className="w-5 h-5 text-slate-400" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects, skills, or commands..."
                  className="flex-1 bg-transparent outline-none text-slate-900 dark:text-white placeholder-slate-400"
                />
                <button onClick={closeSpotlight} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Results */}
              {results.length > 0 && (
                <div className="max-h-96 overflow-y-auto">
                  {results.map((result, idx) => (
                    <motion.button
                      key={result.id}
                      onClick={() => handleSelect(result)}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.02 }}
                      className={`w-full text-left p-4 border-b border-slate-100 dark:border-slate-800 transition-colors ${
                        idx === selectedIndex
                          ? "bg-blue-50 dark:bg-blue-900/20"
                          : "hover:bg-slate-50 dark:hover:bg-slate-800"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{result.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-slate-900 dark:text-white truncate">{result.title}</div>
                          <div className="text-sm text-slate-600 dark:text-slate-400 truncate">
                            {result.description}
                          </div>
                        </div>
                        <span className="text-xs bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-1 rounded">
                          {result.type}
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              )}

              {/* No Results */}
              {query.trim() && results.length === 0 && (
                <div className="p-8 text-center text-slate-500 dark:text-slate-400">No results found for "{query}"</div>
              )}

              {/* Hints */}
              {!query && (
                <div className="p-4 bg-slate-50 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="text-xs text-slate-600 dark:text-slate-400 font-semibold">Quick Actions:</div>
                  <div className="space-y-1 text-xs">
                    <div>
                      Press <kbd className="px-2 py-1 bg-slate-200 dark:bg-slate-700 rounded">↑↓</kbd> to navigate
                    </div>
                    <div>
                      Press <kbd className="px-2 py-1 bg-slate-200 dark:bg-slate-700 rounded">Enter</kbd> to select
                    </div>
                    <div>
                      Press <kbd className="px-2 py-1 bg-slate-200 dark:bg-slate-700 rounded">Esc</kbd> to close
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
