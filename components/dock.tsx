import Link from 'next/link'
import { ReactNode } from 'react'

interface DockItem {
  id: string
  label: string
  icon: string | ReactNode
  link?: string
  action?: string
}

interface DockProps {
  items: DockItem[]
  onDockAction?: (action: string) => void
}

export default function Dock({ items, onDockAction }: DockProps) {
  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className="flex items-center gap-3 bg-slate-700/60 backdrop-blur-xl rounded-full px-6 py-3 shadow-2xl border border-white/10 hover:bg-slate-700/70 transition-colors">
        {items.map((item) => {
          const Component = item.link ? 'a' : 'button'
          return (
            <Component
              key={item.id}
              title={item.label}
              href={item.link}
              target={item.link ? '_blank' : undefined}
              rel={item.link ? 'noopener noreferrer' : undefined}
              onClick={() => item.action && onDockAction?.(item.action)}
              className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-600/50 hover:bg-slate-500/70 transition-all duration-200 hover:scale-110 text-lg backdrop-blur-sm border border-white/10 hover:border-white/30 cursor-pointer"
            >
              {item.icon}
            </Component>
          )
        })}
      </div>
    </div>
  )
}
