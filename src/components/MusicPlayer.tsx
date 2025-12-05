import React, { useEffect, useRef, useState } from 'react'
import { Play, Pause, Volume2 } from 'lucide-react'

export const MusicPlayer = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.2)

  useEffect(() => {
    if (!audioRef.current) {
      const audio = new Audio('https://cdn.pixabay.com/download/audio/2021/09/30/audio_b1b79b07c25c.mp3?filename=calm-ambient-116199.mp3')
      audio.loop = true
      audio.volume = 0.2
      audioRef.current = audio
    }
    return () => {
      audioRef.current?.pause()
      audioRef.current = null
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {})
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="flex items-center gap-3 px-4 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-lg">
        <button
          onClick={toggle}
          aria-label={playing ? 'Pausar música' : 'Tocar música'}
          className="w-9 h-9 rounded-full bg-nexor-purple/30 hover:bg-nexor-purple/50 flex items-center justify-center text-white transition-all"
        >
          {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
        <div className="flex items-center gap-2 text-gray-300">
          <Volume2 className="w-4 h-4" />
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-24 accent-nexor-purple"
          />
        </div>
      </div>
    </div>
  )
}

