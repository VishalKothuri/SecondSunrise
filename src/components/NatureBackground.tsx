"use client"

import React, { useMemo, useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useEmotionalMode } from "@/hooks/use-emotional-mode"

export function NatureBackground() {
  const { mode, isReducedMotion } = useEmotionalMode()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const particles = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 20 + 20,
      delay: Math.random() * -20,
    }))
  }, [])

  const gradientStyles = {
    default: "bg-[var(--sky-horizon)]",
    grounding: "bg-[var(--water-reflection)]",
    "low-energy": "bg-[var(--sky-horizon)] opacity-80",
    "trauma-sensitive": "bg-[var(--forest-canopy)]",
  }

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
      {/* Base Gradient Layer */}
      <motion.div
        animate={{
          scale: isReducedMotion ? 1 : [1, 1.05, 1],
          opacity: [0.8, 0.9, 0.8],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`absolute inset-0 transition-colors duration-[1000ms] ${gradientStyles[mode] || gradientStyles.default}`}
      />

      {/* Floating Particles */}
      {mounted && !isReducedMotion && (
        <div className="absolute inset-0">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ x: `${p.x}%`, y: `${p.y}%`, opacity: 0 }}
              animate={{
                y: [`${p.y}%`, `${p.y - 10}%`, `${p.y}%`],
                opacity: [0, 0.3, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: "easeInOut",
              }}
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: "white",
                borderRadius: "50%",
                filter: "blur(2px)",
              }}
              className="absolute"
            />
          ))}
        </div>
      )}

      {/* Soft Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/paper-fibers.png")' }} />
    </div>
  )
}
