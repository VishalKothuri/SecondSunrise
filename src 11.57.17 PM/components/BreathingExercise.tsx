"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Wind, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function BreathingExercise({ onClose }: { onClose?: () => void }) {
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale")
  const [count, setCount] = useState(4)

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          if (phase === "inhale") {
            setPhase("hold")
            return 4
          } else if (phase === "hold") {
            setPhase("exhale")
            return 4
          } else {
            setPhase("inhale")
            return 4
          }
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [phase])

  const getInstructions = () => {
    switch (phase) {
      case "inhale": return "Breathe in slowly..."
      case "hold": return "Hold gently..."
      case "exhale": return "Breathe out fully..."
    }
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center space-y-8 max-w-sm mx-auto">
      {onClose && (
        <Button variant="ghost" size="icon" className="absolute top-4 right-4" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      )}
      
      <div className="relative flex items-center justify-center w-64 h-64">
        {/* Outer Ripple */}
        <motion.div
          animate={{
            scale: phase === "inhale" ? [1, 1.5] : phase === "hold" ? 1.5 : [1.5, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 4, ease: "easeInOut" }}
          className="absolute inset-0 bg-primary rounded-full"
        />
        
        {/* Core Circle */}
        <motion.div
          animate={{
            scale: phase === "inhale" ? [0.8, 1.2] : phase === "hold" ? 1.2 : [1.2, 0.8],
          }}
          transition={{ duration: 4, ease: "easeInOut" }}
          className="w-32 h-32 bg-primary/20 backdrop-blur-xl rounded-full border-2 border-primary flex items-center justify-center"
        >
          <Wind className="h-10 w-10 text-primary" />
        </motion.div>
        
        {/* Text indicators */}
        <div className="absolute inset-0 flex items-center justify-center">
           <span className="text-4xl font-serif font-bold text-primary opacity-20">{count}</span>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-2xl font-serif font-bold text-foreground transition-all duration-500">
          {getInstructions()}
        </h3>
        <p className="text-muted-foreground text-sm uppercase tracking-widest font-bold">4-4-4 Box Breathing</p>
      </div>
    </div>
  )
}
