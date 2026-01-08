"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ChevronLeft, CheckCircle2, AlertCircle, RefreshCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Card } from '@/components/ui/card'

const questions = [
  {
    id: 1,
    question: "Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"]
  },
  {
    id: 2,
    question: "How often have you had little interest or pleasure in doing things?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"]
  },
  {
    id: 3,
    question: "How often have you felt nervous, anxious, or on edge?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"]
  },
  {
    id: 4,
    question: "How often have you been unable to stop or control worrying?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"]
  },
  {
    id: 5,
    question: "How often have you had trouble falling or staying asleep, or sleeping too much?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"]
  }
]

export default function DiagnosisQuiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [isFinished, setIsFinished] = useState(false)

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers]
    newAnswers[step] = optionIndex
    setAnswers(newAnswers)
    
    if (step < questions.length - 1) {
      setStep(step + 1)
    } else {
      setIsFinished(true)
    }
  }

  const reset = () => {
    setStep(0)
    setAnswers([])
    setIsFinished(false)
  }

  const calculateResult = () => {
    const score = answers.reduce((a, b) => a + b, 0)
    if (score < 5) return { status: "Mild", color: "text-green-500", advice: "You're doing well, but keep practicing self-care!" }
    if (score < 10) return { status: "Moderate", color: "text-yellow-500", advice: "Consider talking to a friend or a counselor about your feelings." }
    return { status: "Significant", color: "text-red-500", advice: "We recommend reaching out to a professional for a detailed consultation." }
  }

  return (
    <div className="max-w-2xl mx-auto p-8 bg-card rounded-[2rem] border shadow-xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-muted">
        <motion.div 
          className="h-full bg-primary" 
          initial={{ width: 0 }}
          animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        {!isFinished ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">Question {step + 1} of {questions.length}</p>
              <h3 className="text-2xl font-serif font-bold leading-tight">{questions[step].question}</h3>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {questions[step].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className="w-full text-left p-4 rounded-xl border-2 border-transparent bg-muted/50 hover:border-primary/50 hover:bg-primary/5 transition-all group flex justify-between items-center"
                >
                  <span className="font-medium">{option}</span>
                  <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>

            {step > 0 && (
              <Button variant="ghost" onClick={() => setStep(step - 1)} className="mt-4">
                <ChevronLeft className="w-4 h-4 mr-2" /> Previous
              </Button>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6 py-8"
          >
            <div className="flex justify-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-primary" />
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-3xl font-serif font-bold">Assessment Complete</h3>
              <p className="text-muted-foreground">Based on your responses, your current distress level is:</p>
              <p className={`text-4xl font-bold ${calculateResult().color}`}>{calculateResult().status}</p>
            </div>
            <Card className="p-6 bg-muted/30 border-none rounded-2xl">
              <div className="flex items-start gap-4 text-left">
                <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-1" />
                <p className="text-sm leading-relaxed">{calculateResult().advice}</p>
              </div>
            </Card>
            <div className="flex gap-4 justify-center">
              <Button onClick={reset} variant="outline" className="rounded-full">
                <RefreshCcw className="w-4 h-4 mr-2" /> Retake Quiz
              </Button>
              <Button className="rounded-full px-8" asChild>
                <a href="/scheduler">Book Consultation</a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
