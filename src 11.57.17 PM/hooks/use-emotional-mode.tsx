"use client"

import React, { createContext, useContext, useEffect, useState } from "react"

export type EmotionalMode = "default" | "grounding" | "low-energy" | "trauma-sensitive"

interface EmotionalModeContextType {
  mode: EmotionalMode
  setMode: (mode: EmotionalMode) => void
  isReducedMotion: boolean
  setIsReducedMotion: (value: boolean) => void
}

const EmotionalModeContext = createContext<EmotionalModeContextType | undefined>(undefined)

export function EmotionalModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<EmotionalMode>("default")
  const [isReducedMotion, setIsReducedMotion] = useState(false)

  useEffect(() => {
    const root = window.document.documentElement
    root.setAttribute("data-mode", mode)
  }, [mode])

  return (
    <EmotionalModeContext.Provider value={{ mode, setMode, isReducedMotion, setIsReducedMotion }}>
      <div className={isReducedMotion ? "reduced-motion" : ""}>
        {children}
      </div>
    </EmotionalModeContext.Provider>
  )
}

export function useEmotionalMode() {
  const context = useContext(EmotionalModeContext)
  if (context === undefined) {
    throw new Error("useEmotionalMode must be used within an EmotionalModeProvider")
  }
  return context
}
