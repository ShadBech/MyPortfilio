"use client"

import WindowFrame from "./window-frame"
import { PROJECTS_DATA } from "@/lib/constants"
import { useState } from "react"
import { motion } from "framer-motion"

interface FinderWindowProps {
  windowId: string
  x: number
  y: number
  width: number
  height: number
  zIndex: number
  isMinimized: boolean
}

export default function FinderWindow({ windowId, x, y, width, height, zIndex, isMinimized }: FinderWindowProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const tags = ["All", "React", "Node.js", "MongoDB", "Express", "Python", "Chrome Extension"]

  const filteredProjects =
    selectedTag && selectedTag !== "All" ? PROJECTS_DATA.filter((p) => p.tags.includes(selectedTag)) : PROJECTS_DATA

  return (
    <WindowFrame
      id={windowId}
      title="Finder - My Projects"
      x={x}
      y={y}
      width={width}
      height={height}
      zIndex={zIndex}
      isMinimized={isMinimized}
    >
      <div className="h-full flex flex-col bg-white dark:bg-slate-900">
        {/* Sidebar */}
        <div className="flex flex-1">
          <div className="w-32 bg-slate-50 dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 p-4 flex flex-col gap-2 overflow-y-auto">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag === "All" ? null : tag)}
                className={`text-left px-3 py-2 rounded text-sm font-medium transition-colors ${
                  (tag === "All" && !selectedTag) || selectedTag === tag
                    ? "bg-blue-500 text-white"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="flex-1 p-4 overflow-y-auto">
            <div className="grid grid-cols-2 gap-4">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="h-24 bg-gradient-to-br from-blue-400 to-purple-500" />
                  <div className="p-3">
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{project.name}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{project.description}</p>
                    <div className="flex gap-1 flex-wrap mt-2">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </WindowFrame>
  )
}
