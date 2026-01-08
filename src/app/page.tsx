"use client"

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { 
  ArrowRight, Heart, Shield, Users, Sparkles, Brain, Waves, 
  Lightbulb, Compass, Leaf, Droplets, Sun, Wind, Anchor,
  Phone, MessageSquare, Calendar, BookOpen, Quote
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { NatureBackground } from "@/components/NatureBackground"
import { FallingLeaves } from "@/components/FallingLeaves"
import { WaterWaves } from "@/components/WaterWaves"
import { AmbientAudio } from "@/components/AmbientAudio"
import { GroundingButton } from "@/components/GroundingButton"
import { useEmotionalMode, EmotionalMode } from "@/hooks/use-emotional-mode"
import AIChat from "@/components/AIChat"

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1.2, ease: "easeOut" }
}

export default function Home() {
  const { mode, setMode } = useEmotionalMode()

  const modes: { id: EmotionalMode; label: string; icon: any; color: string }[] = [
    { id: "default", label: "Clear Sky", icon: Sun, color: "text-blue-500" },
    { id: "grounding", label: "Calm Water", icon: Waves, color: "text-cyan-500" },
    { id: "low-energy", label: "Soft Sunrise", icon: Sparkles, color: "text-orange-500" },
    { id: "trauma-sensitive", label: "Quiet Forest", icon: Leaf, color: "text-green-500" },
  ]

  return (
    <div className="flex flex-col min-h-screen selection:bg-primary/20 relative overflow-hidden">
      <NatureBackground />
      <FallingLeaves />
      <AmbientAudio />
      <GroundingButton />
      <AIChat />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-32 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="container mx-auto text-center z-10"
        >
          <Badge variant="outline" className="mb-8 border-primary/20 text-primary px-6 py-2 rounded-full uppercase tracking-[0.2em] text-[10px] font-bold bg-background/50 backdrop-blur-xl">
            Second Sunrise • Mental Health Awareness
          </Badge>
          
          <h1 className="font-serif text-5xl md:text-8xl font-bold tracking-tight mb-8 text-foreground leading-[1.1]">
            A sanctuary for <br /><span className="text-primary italic">healing and hope.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
            Find the resources, support, and community you need to navigate your mental health journey with grace.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
            <Button size="lg" className="rounded-full px-12 h-16 text-lg shadow-xl shadow-primary/20 hover:scale-105 transition-all bg-primary text-primary-foreground font-bold" asChild>
              <Link href="/scheduler">
                Schedule Counseling <ArrowRight className="ml-3 h-6 w-6" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-12 h-16 text-lg border-2 border-primary/20 hover:bg-primary/5 font-bold" asChild>
              <Link href="#resources">
                Access Resources
              </Link>
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto p-2 bg-background/40 backdrop-blur-2xl rounded-[2.5rem] border border-white/20 shadow-inner">
            {modes.map((m) => (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`flex items-center gap-3 px-6 py-3 rounded-full transition-all duration-500 ${
                  mode === m.id 
                    ? "bg-background shadow-lg text-foreground scale-105" 
                    : "text-muted-foreground hover:bg-background/40"
                }`}
              >
                <m.icon className={`h-5 w-5 ${m.color}`} />
                <span className="text-sm font-bold tracking-tight">{m.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        <WaterWaves />
      </section>

      {/* Emergency Help Banner */}
      <section className="bg-primary/10 py-6 border-y border-primary/20 backdrop-blur-md">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-4 text-center">
          <Phone className="w-5 h-5 text-primary" />
          <p className="font-bold">Immediate Help: National Suicide Prevention Lifeline: <span className="text-primary underline">988</span></p>
          <span className="hidden md:inline text-muted-foreground">|</span>
          <p className="font-bold">Crisis Text Line: Text <span className="text-primary underline">HOME</span> to <span className="text-primary underline">741741</span></p>
        </div>
      </section>

      {/* Key Features Section */}
      <section id="resources" className="py-32 bg-background/30 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold font-serif mb-6">Tools for your <span className="text-primary italic">journey.</span></h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive support tailored to help you understand, manage, and overcome mental health challenges.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: "Mental Health Education", 
                desc: "In-depth information about anxiety, depression, and other disorders to help you understand what you're experiencing.", 
                icon: BookOpen,
                href: "/resources"
              },
              { 
                title: "Counseling Scheduler", 
                desc: "Easy online booking for professional counseling appointments with therapists who specialize in your needs.", 
                icon: Calendar,
                href: "/scheduler"
              },
              { 
                title: "Interactive Community", 
                desc: "Join our safe, moderated forums and chat rooms to connect with others on a similar path.", 
                icon: MessageSquare,
                href: "/community"
              },
              { 
                title: "Local & National Helplines", 
                desc: "A curated list of crisis centers and support lines available to you 24/7.", 
                icon: Phone,
                href: "/resources#helplines"
              },
              { 
                title: "Expert Insights & Blog", 
                desc: "Regular articles and tips from mental health professionals on mindfulness, coping strategies, and wellness.", 
                icon: Lightbulb,
                href: "/blog"
              },
              { 
                title: "Overcoming Challenges", 
                desc: "Real stories of resilience and recovery from individuals who have navigated mental health disorders.", 
                icon: Heart,
                href: "/resources#testimonials"
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-[2.5rem] bg-background/50 border border-white/20 backdrop-blur-xl group hover:bg-background transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                <p className="text-muted-foreground leading-relaxed mb-6">{feature.desc}</p>
                <Button variant="ghost" className="p-0 hover:bg-transparent text-primary font-bold group" asChild>
                  <Link href={feature.href}>
                    Learn more <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-32 bg-muted/20 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-primary/10 text-primary border-none px-4 py-1">Voices of Hope</Badge>
            <h2 className="text-4xl md:text-6xl font-bold font-serif">Stories of <span className="italic">resilience.</span></h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "Second Sunrise gave me the tools to navigate my anxiety when I felt completely lost. The community support is unmatched.",
                author: "Sarah J.",
                role: "Community Member"
              },
              {
                quote: "I finally found a place that doesn't feel clinical. The gentle approach helped me open up about my depression for the first time.",
                author: "Michael R.",
                role: "Grew through Counseling"
              },
              {
                quote: "The resources here are life-changing. Having all the helplines and educational content in one place is so helpful during tough days.",
                author: "Elena W.",
                role: "Daily Visitor"
              }
            ].map((testimonial, i) => (
              <motion.div 
                key={i}
                {...fadeIn}
                className="p-10 rounded-[3rem] bg-background/50 border border-white/20 backdrop-blur-xl"
              >
                <Quote className="w-10 h-10 text-primary/20 mb-6" />
                <p className="text-lg italic mb-8 leading-relaxed">&quot;{testimonial.quote}&quot;</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                    {testimonial.author[0]}
                  </div>
                  <div>
                    <p className="font-bold">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-40 relative">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-5xl md:text-8xl font-bold font-serif mb-8 tracking-tighter">You are not <br /><span className="text-primary italic">alone.</span></h2>
            <p className="text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Start your journey today with a community that cares and resources that empower.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button size="lg" className="rounded-full px-12 h-16 text-lg shadow-xl shadow-primary/20 bg-primary" asChild>
                <Link href="/scheduler">Get Professional Care</Link>
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-12 h-16 text-lg border-2" asChild>
                <Link href="/community">Join the Discussion</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-primary/10 bg-background/50 backdrop-blur-xl">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-3 mb-8">
            <Heart className="h-8 w-8 text-primary animate-pulse" />
            <span className="font-serif text-3xl font-bold">Second Sunrise</span>
          </div>
          <p className="text-muted-foreground max-w-md mx-auto mb-12 text-lg">
            Supporting mental health awareness through education, community, and care.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-sm font-bold uppercase tracking-widest text-muted-foreground mb-12">
            <Link href="/resources" className="hover:text-primary transition-colors">Disorder Info</Link>
            <Link href="/resources#helplines" className="hover:text-primary transition-colors">Helplines</Link>
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <Link href="/community" className="hover:text-primary transition-colors">Community</Link>
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
          </div>
          <p className="text-sm text-muted-foreground/60">
            © 2026 Second Sunrise Health • Dedicated to Mental Well-being.
          </p>
        </div>
      </footer>
    </div>
  )
}
