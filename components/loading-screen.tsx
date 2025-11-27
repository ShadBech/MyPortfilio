'use client'

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-teal-400 via-cyan-400 to-blue-600 flex items-center justify-center z-50">
      <div className="flex flex-col items-center gap-6">
        {/* Apple Logo style loader */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-white/30 border-t-white animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-4 border-transparent border-r-white/60 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
        </div>
        
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Loading Portfolio</h1>
          <p className="text-white/70 text-sm">Setting up your desktop...</p>
        </div>
      </div>
    </div>
  )
}
