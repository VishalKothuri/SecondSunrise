"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Anchor, Sparkles, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEmotionalMode } from "@/hooks/use-emotional-mode"
import { BreathingExercise } from "./BreathingExercise"

export function GroundingButton() {
  const { mode, setMode, setIsReducedMotion } = useEmotionalMode()
  const [isOpen, setIsOpen] = useState(false)

  const handleGround = () => {
    if (mode === "grounding") {
      setMode("default")
      setIsReducedMotion(false)
    } else {
      setMode("grounding")
      setIsReducedMotion(true)
      setIsOpen(true)
    }
  }

  return (
    <>
      <div className="fixed bottom-6 left-6 z-50">
        <Button
          onClick={handleGround}
          className={`rounded-full h-14 px-6 gap-3 shadow-xl transition-all duration-500 ${
            mode === "grounding" 
              ? "bg-primary text-primary-foreground scale-110" 
              : "bg-background/80 backdrop-blur-xl text-primary border-primary/20 hover:bg-primary/5"
          }`}
        >
          {mode === "grounding" ? <Sparkles className="h-5 w-5" /> : <Anchor className="h-5 w-5" />}
          <span className="font-bold uppercase tracking-widest text-xs">
            {mode === "grounding" ? "Grounded" : "Pause & Ground"}
          </span>
        </Button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-background/90 backdrop-blur-2xl border shadow-2xl rounded-[3rem] p-4 pointer-events-auto relative max-w-md w-full overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-primary/20" />
               <BreathingExercise onClose={() => setIsOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
