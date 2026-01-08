"use client"

import React, { useEffect, useState } from 'react'

export function FallingLeaves() {
  const [leaves, setLeaves] = useState<{ id: number; left: string }[]>([])

  useEffect(() => {
    setLeaves([...Array(30)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
    })))
  }, [])

  if (leaves.length === 0) return null

  return (
    <div id="leaves">
      {leaves.map((leaf) => (
        <i key={leaf.id} style={{ left: leaf.left }}></i>
      ))}
    </div>
  )
}
