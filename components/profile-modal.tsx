'use client'

import { useEffect } from 'react'
import SoftSkills from './soft-skills'
import TechStack from './tech-stack'

interface ProfileModalProps {
  id: string
  onClose: () => void
}

export default function ProfileModal({ id, onClose }: ProfileModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  const content = {
    projects: {
      title: 'My Projects',
      items: [
        {
          name: 'Event Hosting Platform',
          description: 'Full-stack MERN application for hosting and managing events',
          tech: ['React.js', 'Node.js', 'Express', 'MongoDB'],
          date: 'Aug - Sep 2025',
        },
        {
          name: 'Team-Control',
          description: 'Responsive task management SPA with AI chatbot assistant',
          tech: ['React', 'JavaScript', 'AI Integration'],
          date: '2024',
        },
        {
          name: 'YouTube Bookmark Chrome Extension',
          description: 'Browser extension for bookmarking YouTube timestamps with notes',
          tech: ['JavaScript', 'Chrome Extension API'],
          date: '2024',
        },
        {
          name: 'Real-Time Weather Application',
          description: 'Responsive weather app with live data and city search',
          tech: ['React', 'OpenWeatherMap API', 'Tailwind CSS'],
          date: '2024',
        },
        {
          name: 'Image Steganography CLI Tool',
          description: 'Command-line tool for image encoding with LSB technique',
          tech: ['Python', 'CLI'],
          date: '2024',
        },
      ],
    },
    resume: {
      title: 'Resume',
      isResume: true,
      header: {
        name: 'Bechir Ben Salem',
        title: 'Full-Stack Developer',
        tagline: 'MERN Stack • React • Node.js',
        email: 'bechirslm004@gmail.com',
        github: 'github.com/ShadBech',
      },
      sections: [
        {
          heading: 'OBJECTIVE',
          content: 'Computer Science student with practical MERN stack development experience seeking a remote full-stack or front-end developer position to deliver high-quality web solutions.'
        },
        {
          heading: 'WORK EXPERIENCE',
          content: 'Full-Stack Web Developer Intern at ARSII (08/2025 – 09/2025)\n• Independently designed and developed a complete event hosting platform using MERN stack\n• Built responsive React front-end and RESTful API backend with Express/Node.js\n• Implemented secure data handling with MongoDB operations\n• Delivered production-ready application within project timeline'
        },
        {
          heading: 'EDUCATION',
          content: 'Bachelor\'s Degree in Computer Science\nHigher Institute of Computer Science and Communication Technologies, Hammam Sousse\nExpected: June 2026'
        },
        {
          heading: 'TECHNICAL SKILLS',
          content: 'Frontend: React.js, Vite, HTML5, CSS3, JavaScript (ES6+), Bootstrap\nBackend: Node.js, Express.js, RESTful APIs\nDatabases: MongoDB, SQL\nTools: Git, GitHub, Chrome Extensions API\nOther: Python'
        },
        {
          heading: 'LANGUAGES & CERTIFICATIONS',
          content: 'Arabic: Native\nFrench: Fluent\nEnglish: Professional'
        },
        {
          heading: 'PROJECTS',
          content: 'Event Hosting Platform (MERN Stack) - Full-stack web application for hosting and managing events with user authentication, event creation, registration, and data updates.\n\nTeam-Control – Task Management - Responsive SPA with task creation, status tracking, prioritization, and integrated AI chatbot assistant.\n\nYouTube Bookmark Chrome Extension - Browser extension for bookmarking YouTube timestamps with custom notes and bookmark management UI.\n\nReal-Time Weather Application - Responsive weather app fetching live data from OpenWeatherMap API with city search and dynamic UI updates.\n\nImage Steganography CLI Tool - Command-line tool for hiding and extracting images using LSB encoding with user-friendly interface.'
        }
      ]
    },
    about: {
      title: 'About Bechir',
      showSkills: true,
    },
    about: {
      title: 'About Bechir',
      showSkills: true,
    }
  }

  const data = content[id as keyof typeof content] || { title: 'Profile' }

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-slate-800/95 backdrop-blur-xl rounded-2xl shadow-2xl max-w-3xl w-full max-h-[80vh] overflow-hidden border border-white/20 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Window Header */}
        <div className="flex items-center justify-between bg-slate-700/50 px-6 py-4 border-b border-white/10 sticky top-0">
          <h2 className="text-white font-semibold text-lg">{data.title}</h2>
          <button
            onClick={onClose}
            className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/20 transition-colors text-white/60 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(80vh-60px)]">
          {'isResume' in data && data.isResume && data.header && (
            <div className="mb-8 pb-6 border-b border-white/20">
              <h1 className="text-3xl font-bold text-white mb-1">{data.header.name}</h1>
              <p className="text-cyan-300 text-lg font-semibold mb-3">{data.header.title}</p>
              <p className="text-white/70 text-sm mb-3">{data.header.tagline}</p>
              <div className="flex gap-4 text-xs text-white/60">
                <a href={`mailto:${data.header.email}`} className="hover:text-cyan-300 transition-colors flex items-center gap-1">
                  <span>📧</span> {data.header.email}
                </a>
                <a href={`https://github.com/ShadBech`} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 transition-colors flex items-center gap-1">
                  <span>💼</span> {data.header.github}
                </a>
              </div>
            </div>
          )}

          {'items' in data ? (
            <div className="space-y-4">
              {data.items.map((item, idx) => (
                <div key={idx} className="pb-4 border-b border-white/10 last:border-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="text-white font-semibold">{item.name}</h3>
                    {item.date && <span className="text-white/50 text-xs whitespace-nowrap">{item.date}</span>}
                  </div>
                  <p className="text-white/60 text-sm mb-2">{item.description}</p>
                  <div className="flex gap-2 flex-wrap">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 bg-cyan-500/30 text-cyan-100 rounded text-xs font-medium border border-cyan-500/50"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : 'showSkills' in data && data.showSkills ? (
            <div className="space-y-6">
              <SoftSkills />
              <TechStack />
            </div>
          ) : 'sections' in data ? (
            <div className="space-y-5">
              {data.sections.map((section, idx) => (
                <div key={idx}>
                  <h3 className="text-cyan-300 font-bold text-sm mb-2 uppercase tracking-wide">{section.heading}</h3>
                  <p className="text-white/80 text-sm whitespace-pre-line leading-relaxed">{section.content}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-white/80 leading-relaxed">{data}</p>
          )}
        </div>
      </div>
    </div>
  )
}
