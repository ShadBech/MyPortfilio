export default function SoftSkills() {
  const skills = [
    { name: 'Problem Solving', icon: '🧩' },
    { name: 'Team Collaboration', icon: '🤝' },
    { name: 'Communication', icon: '💬' },
    { name: 'Mobile Development', icon: '📱' },
    { name: 'Web Development', icon: '🌐' },
    { name: 'Database Design', icon: '🗄️' },
    { name: 'Object-Oriented Programming', icon: '🏗️' },
    { name: 'RESTful APIs', icon: '🔌' },
    { name: 'Microservices', icon: '🔗' },
    { name: 'Security & Auth', icon: '🔐' },
    { name: 'AI Integration', icon: '🤖' },
    { name: 'Time Management', icon: '⏱️' },
  ]

  return (
    <div className="bg-slate-800/50 rounded-xl p-6 border border-white/10">
      <h3 className="text-cyan-300 font-bold text-sm mb-4 uppercase tracking-wide">Soft Skills & Concepts</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {skills.map((skill) => (
          <div key={skill.name} className="flex flex-col items-center justify-center p-4 bg-slate-700/50 rounded-lg hover:bg-slate-600/50 transition-colors border border-white/10">
            <div className="text-3xl mb-2">{skill.icon}</div>
            <p className="text-white/80 text-xs text-center font-medium">{skill.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
