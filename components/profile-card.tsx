export default function ProfileCard() {
  return (
    <div className="mt-4 max-w-md mx-auto">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-shadow">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-cyan-300 to-blue-500 rounded-full flex items-center justify-center text-3xl flex-shrink-0 shadow-lg">
            💻
          </div>

          <div className="flex-1 min-w-0">
            <h1 className="text-white font-bold text-lg leading-tight">Bechir Ben Salem</h1>
            <p className="text-cyan-100 text-sm font-medium">Full-Stack Developer</p>
            <p className="text-white/60 text-xs mt-2">MERN Stack • React • Node.js</p>

            <div className="mt-3 space-y-1">
              <p className="text-white/70 text-xs">📧 bechirslm004@gmail.com</p>
              <p className="text-white/70 text-xs">💼 github.com/ShadBech</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
