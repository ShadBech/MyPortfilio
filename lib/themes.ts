export const backgroundThemes = {
  default: {
    name: "Teal Gradient",
    background: "bg-gradient-to-br from-teal-400 via-cyan-400 to-blue-600",
    darkBackground: "bg-slate-950",
  },
  monterey: {
    name: "Monterey",
    background: "bg-gradient-to-br from-orange-300 via-red-300 to-purple-400",
    darkBackground: "bg-slate-900",
  },
  "big-sur": {
    name: "Big Sur",
    background: "bg-gradient-to-br from-sky-200 via-emerald-100 to-green-300",
    darkBackground: "bg-slate-950",
  },
  sunset: {
    name: "Sunset",
    background: "bg-gradient-to-br from-amber-300 via-orange-400 to-rose-500",
    darkBackground: "bg-slate-900",
  },
  ocean: {
    name: "Ocean",
    background: "bg-gradient-to-br from-cyan-300 via-blue-400 to-indigo-600",
    darkBackground: "bg-slate-950",
  },
  forest: {
    name: "Forest",
    background: "bg-gradient-to-br from-emerald-300 via-green-400 to-teal-600",
    darkBackground: "bg-slate-900",
  },
}

export type BackgroundType = keyof typeof backgroundThemes
