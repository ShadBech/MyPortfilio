import { create } from "zustand"

export interface WindowState {
  id: string
  title: string
  x: number
  y: number
  width: number
  height: number
  zIndex: number
  isMinimized: boolean
}

interface DesktopStore {
  windows: WindowState[]
  focusedWindowId: string | null
  isDarkMode: boolean
  isSpotlightOpen: boolean
  currentBackground: "default" | "monterey" | "big-sur" // add background state

  // Window management
  openWindow: (window: Omit<WindowState, "zIndex" | "isMinimized">) => void
  closeWindow: (id: string) => void
  minimizeWindow: (id: string) => void
  maximizeWindow: (id: string) => void
  updateWindowPosition: (id: string, x: number, y: number) => void
  updateWindowSize: (id: string, width: number, height: number) => void
  focusWindow: (id: string) => void

  // Theme
  toggleTheme: () => void
  setBackground: (bg: "default" | "monterey" | "big-sur") => void // add background setter

  // Spotlight
  openSpotlight: () => void
  closeSpotlight: () => void
}

export const useDesktopStore = create<DesktopStore>((set, get) => ({
  windows: [],
  focusedWindowId: null,
  isDarkMode: false,
  isSpotlightOpen: false,
  currentBackground: "default", // initialize background

  openWindow: (window) =>
    set((state) => ({
      windows: [
        ...state.windows,
        { ...window, zIndex: Math.max(0, ...state.windows.map((w) => w.zIndex)) + 1, isMinimized: false },
      ],
    })),

  closeWindow: (id) =>
    set((state) => ({
      windows: state.windows.filter((w) => w.id !== id),
    })),

  minimizeWindow: (id) =>
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, isMinimized: true } : w)),
    })),

  maximizeWindow: (id) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, x: 0, y: 32, width: window.innerWidth, height: window.innerHeight - 32 } : w,
      ),
    })),

  updateWindowPosition: (id, x, y) =>
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, x, y } : w)),
    })),

  updateWindowSize: (id, width, height) =>
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, width, height } : w)),
    })),

  focusWindow: (id) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, zIndex: Math.max(0, ...state.windows.map((w) => w.zIndex)) + 1 } : w,
      ),
      focusedWindowId: id,
    })),

  toggleTheme: () =>
    set((state) => ({
      isDarkMode: !state.isDarkMode,
    })),

  setBackground: (bg) => set({ currentBackground: bg }), // add background setter

  openSpotlight: () => set({ isSpotlightOpen: true }),
  closeSpotlight: () => set({ isSpotlightOpen: false }),
}))
