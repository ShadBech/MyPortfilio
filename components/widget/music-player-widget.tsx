"use client"

import { useEffect, useState, useRef } from "react"
import { Music, Play, Pause, SkipForward, SkipBack } from "lucide-react"

export default function MusicPlayerWidget() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTrack, setCurrentTrack] = useState(0)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)

  const tracks = [
    { title: "Never Gonna Give You Up", artist: "Rick Astley", file: "/music/never-gonna-give-you-up.mp3" },
    { title: "You're My Heart, You're My Soul", artist: "Modern Talking", file: "/music/youre-my-heart.mp3" },
    { title: "Come As You Are", artist: "Nirvana", file: "/music/come-as-you-are.mp3" },
  ]

  // 🔥 FIXED — load track and wait for canplay before playing
// Load audio when the track changes
useEffect(() => {
  const audio = audioRef.current;
  if (!audio) return;

  audio.src = tracks[currentTrack].file;

  const handleCanPlay = () => {
    if (isPlaying) {
      audio.play().catch(() => {});
    }
  };

  audio.addEventListener("canplay", handleCanPlay);

  return () => {
    audio.removeEventListener("canplay", handleCanPlay);
  };
}, [currentTrack]);


  // Play/pause toggle
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.play().catch(() => {})
    } else {
      audio.pause()
    }
  }, [isPlaying])

  // Update progress + duration
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateProgress = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100)
      }
    }

    const updateDuration = () => {
      setDuration(audio.duration)
    }

    audio.addEventListener("timeupdate", updateProgress)
    audio.addEventListener("loadedmetadata", updateDuration)
    audio.addEventListener("ended", () => {
      setCurrentTrack((prev) => (prev + 1) % tracks.length)
    })

    return () => {
      audio.removeEventListener("timeupdate", updateProgress)
      audio.removeEventListener("loadedmetadata", updateDuration)
    }
  }, [])

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || !audioRef.current.duration) return
    
    const rect = e.currentTarget.getBoundingClientRect()
    const percentage = (e.clientX - rect.left) / rect.width
    audioRef.current.currentTime = percentage * audioRef.current.duration
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-lg border border-slate-200 dark:border-slate-700 w-48 h-48 flex flex-col items-center justify-between">
      <audio ref={audioRef} />
      
      <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
        <Music className="w-5 h-5" />
        <span className="text-xs font-semibold">Now Playing</span>
      </div>

      <div className="text-center flex-1 flex flex-col items-center justify-center">
        <div className="text-sm font-bold text-slate-900 dark:text-white">{tracks[currentTrack].title}</div>
        <div className="text-xs text-slate-500 dark:text-slate-400">{tracks[currentTrack].artist}</div>
      </div>

      <div 
        className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1 mb-2 cursor-pointer hover:h-1.5 transition-all"
        onClick={handleProgressClick}
      >
        <div className="h-full bg-blue-500 rounded-full transition-all" style={{ width: `${progress}%` }} />
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setCurrentTrack((prev) => (prev - 1 + tracks.length) % tracks.length)}
          className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
        >
          <SkipBack className="w-4 h-4 text-slate-600 dark:text-slate-400" />
        </button>

        <button 
          onClick={() => setIsPlaying(!isPlaying)} 
          className="p-2 bg-blue-500 hover:bg-blue-600 rounded-full transition-colors"
        >
          {isPlaying ? <Pause className="w-4 h-4 text-white" /> : <Play className="w-4 h-4 text-white" />}
        </button>

        <button
          onClick={() => setCurrentTrack((prev) => (prev + 1) % tracks.length)}
          className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
        >
          <SkipForward className="w-4 h-4 text-slate-600 dark:text-slate-400" />
        </button>
      </div>
    </div>
  )
}
