interface DesktopIconProps {
  name: string
  icon: string
  color: string
  onClick: () => void
}

export default function DesktopIcon({
  name,
  icon,
  color,
  onClick,
}: DesktopIconProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-3 group cursor-pointer transition-all duration-200 hover:scale-110 active:scale-95 mx-auto"
    >
      <div
        className={`w-20 h-20 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center text-4xl shadow-lg group-hover:shadow-xl transition-shadow`}
      >
        {icon}
      </div>

      <p className="text-white text-center text-xs font-medium max-w-[100px] drop-shadow-lg group-hover:drop-shadow-xl transition-all">
        {name}
      </p>
    </button>
  )
}
