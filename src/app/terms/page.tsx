"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Scale, Gavel, FileCheck, AlertCircle, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export default function TermsPage() {
  return (
    <div className="min-h-screen py-20 bg-background selection:bg-secondary/20">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 space-y-6"
        >
          <Button variant="ghost" asChild className="rounded-full -ml-4 mb-4">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
            </Link>
          </Button>
          <Badge className="bg-secondary/10 text-secondary border-none px-4 py-1">Legal Agreement</Badge>
          <h1 className="text-5xl md:text-7xl font-bold font-serif tracking-tighter leading-none">Terms of <br /><span className="text-secondary italic">Engagement</span></h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            By using Second Sunrise, you agree to foster a safe, respectful, and supportive environment for yourself and others.
          </p>
        </motion.div>

        <div className="space-y-12">
          <section className="p-8 rounded-[2.5rem] bg-secondary/5 border border-secondary/10">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-12 w-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary">
                <Gavel className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold font-serif">Community Agreement</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Our platform is built on mutual respect. We do not tolerate harassment, hate speech, or the dissemination of harmful medical misinformation.
            </p>
            <div className="grid grid-cols-1 gap-4">
              {[
                "You must be 13 or older to use this platform.",
                "Content shared must be respectful and non-triggering where possible.",
                "Professional medical advice is not provided by the platform itself.",
                "Abuse of the AI companion Riley will result in account suspension."
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-background border border-secondary/5">
                  <AlertCircle className="h-5 w-5 text-secondary shrink-0" />
                  <p className="text-sm font-medium">{item}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="prose prose-slate dark:prose-invert max-w-none">
            <h3 className="text-2xl font-bold font-serif flex items-center gap-2 mb-6">
              <Scale className="h-5 w-5 text-secondary" /> Terms of Service
            </h3>
            <div className="space-y-8 text-muted-foreground">
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-foreground">1. Acceptance of Terms</h4>
                <p className="text-sm leading-relaxed">
                  By accessing and using Second Sunrise, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-bold text-foreground">2. Disclaimer of Professional Advice</h4>
                <p className="text-sm leading-relaxed">
                  The content on Second Sunrise, including text, graphics, images, and information obtained from our AI companion, is for informational purposes only. It is not intended to be a substitute for professional medical advice, diagnosis, or treatment.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-bold text-foreground">3. User Conduct</h4>
                <p className="text-sm leading-relaxed">
                  You are solely responsible for all code, video, images, information, data, text, software, music, sound, photographs, graphics, messages or other materials that you upload, post, publish or display.
                </p>
              </div>
            </div>
          </section>

          <Button className="w-full h-16 rounded-2xl text-lg font-bold bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-xl shadow-secondary/20" asChild>
            <Link href="/auth">Accept & Join Community</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
