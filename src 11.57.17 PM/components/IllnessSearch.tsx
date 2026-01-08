"use client"

import React, { useState } from 'react'
import { Search, ArrowRight, Info, ShieldAlert, HeartPulse, Brain } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const illnesses = [
  {
    name: "General Anxiety Disorder (GAD)",
    category: "Anxiety",
    description: "Characterized by persistent and excessive worry about a number of different things.",
    steps: ["Acknowledge the feeling", "Deep breathing (4-7-8 technique)", "Identify triggers", "Consult a professional"],
    icon: ShieldAlert
  },
  {
    name: "Major Depressive Disorder",
    category: "Mood",
    description: "Persistent feelings of sadness and loss of interest in activities.",
    steps: ["Establish a small daily goal", "Reach out to a trusted person", "Focus on nutrition and sleep", "Seek therapy or medication"],
    icon: HeartPulse
  },
  {
    name: "Panic Disorder",
    category: "Anxiety",
    description: "Sudden episodes of intense fear that trigger severe physical reactions.",
    steps: ["Recognize it's a panic attack", "Find a quiet space", "Repeat a calming mantra", "Ground yourself with 5-4-3-2-1 senses"],
    icon: Brain
  },
  {
    name: "Social Anxiety",
    category: "Anxiety",
    description: "Overwhelming self-consciousness and excess fear of entire social situations.",
    steps: ["Start with small social interactions", "Prepare conversation topics", "Focus on others rather than self", "Challenge negative thoughts"],
    icon: Search
  }
]

export default function IllnessSearch() {
  const [query, setQuery] = useState('')

  const filtered = illnesses.filter(i => 
    i.name.toLowerCase().includes(query.toLowerCase()) || 
    i.category.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="space-y-8">
      <div className="relative max-w-xl mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <Input 
          placeholder="Search for conditions (e.g., Anxiety, Depression...)" 
          className="pl-12 h-14 rounded-full border-primary/20 bg-background/50 backdrop-blur shadow-lg focus:ring-2 focus:ring-primary/20"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((item, idx) => (
          <Card key={idx} className="group hover:shadow-2xl transition-all duration-500 border-none bg-muted/30 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <item.icon className="w-24 h-24" />
            </div>
            <CardHeader>
              <div className="flex justify-between items-start mb-2">
                <Badge variant="secondary" className="rounded-full px-3">{item.category}</Badge>
              </div>
              <CardTitle className="text-2xl font-serif">{item.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                  <Info className="w-3 h-3" /> Recommended Steps
                </p>
                <div className="space-y-1">
                  {item.steps.map((step, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                      {step}
                    </div>
                  ))}
                </div>
              </div>
              <button className="pt-4 text-primary text-xs font-bold uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
                Full Guide <ArrowRight className="w-3 h-3" />
              </button>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {filtered.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No conditions found matching your search. Try another term or contact our support.</p>
        </div>
      )}
    </div>
  )
}
