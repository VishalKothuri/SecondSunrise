"use client"

import React, { useState, useRef, useEffect } from "react"
import { Volume2, VolumeX, Play, Pause, Wind, Droplets, Waves as OceanIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"

const SOUNDS = [
  { id: "stream", name: "Gentle Stream", icon: Droplets, url: "https://assets.mixkit.co/active_storage/sfx/2432/2432-preview.mp3" },
  { id: "rain", name: "Light Rain", icon: Wind, url: "https://assets.mixkit.co/active_storage/sfx/2430/2430-preview.mp3" },
  { id: "ocean", name: "Distant Ocean", icon: OceanIcon, url: "https://assets.mixkit.co/active_storage/sfx/2429/2429-preview.mp3" },
]

export function AmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [activeSound, setActiveSound] = useState(SOUNDS[0])
  const [volume, setVolume] = useState([50])
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume[0] / 100
    }
  }, [volume])

  const togglePlay = () => {
    if (!audioRef.current) return
    
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setIsPlaying(!isPlaying)
  }

  const changeSound = (sound: typeof SOUNDS[0]) => {
    setActiveSound(sound)
    if (audioRef.current) {
      audioRef.current.src = sound.url
      if (isPlaying) audioRef.current.play()
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-background/80 backdrop-blur-xl p-3 rounded-full border shadow-lg transition-all hover:shadow-xl group">
      <audio ref={audioRef} src={activeSound.url} loop />
      
      <div className="flex gap-2 overflow-hidden w-0 group-hover:w-auto transition-all duration-500 opacity-0 group-hover:opacity-100">
        {SOUNDS.map((sound) => (
          <Button
            key={sound.id}
            variant="ghost"
            size="icon"
            className={`rounded-full h-8 w-8 ${activeSound.id === sound.id ? "bg-primary/20 text-primary" : ""}`}
            onClick={() => changeSound(sound)}
            title={sound.name}
          >
            <sound.icon className="h-4 w-4" />
          </Button>
        ))}
        <div className="w-24 px-2 flex items-center">
          <Slider
            value={volume}
            onValueChange={setVolume}
            max={100}
            step={1}
            className="w-full"
          />
        </div>
      </div>

      <Button
        variant="primary"
        size="icon"
        className="rounded-full h-10 w-10 shadow-md"
        onClick={togglePlay}
      >
        {isPlaying ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
      </Button>
    </div>
  )
}
