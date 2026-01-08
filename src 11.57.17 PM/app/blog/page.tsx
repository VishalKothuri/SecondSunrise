"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { BookOpen, Clock, Calendar, ArrowRight, Search, Heart, Sparkles, MessageCircle, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const posts = [
  {
    title: "Understanding the Connection Between Sleep and Mental Health",
    excerpt: "Quality sleep is the foundation of mental well-being. Learn how to improve your circadian rhythm and find rest.",
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=800",
    category: "Wellness",
    author: "Dr. Emily Chen",
    date: "May 12, 2026",
    readTime: "6 min read"
  },
  {
    title: "5 Mindfulness Practices You Can Do Anywhere",
    excerpt: "Mindfulness doesn't require a quiet room. Explore these simple techniques to stay grounded in your daily life.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
    category: "Coping Skills",
    author: "Mark Thompson",
    date: "May 10, 2026",
    readTime: "4 min read"
  },
  {
    title: "Breaking the Silence: How to Talk to Loved Ones About Depression",
    excerpt: "Starting the conversation is often the hardest part. We've compiled a guide to help you navigate these sensitive talks.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800",
    category: "Relationships",
    author: "Sarah Jenkins",
    date: "May 08, 2026",
    readTime: "8 min read"
  }
]

export default function BlogPage() {
  return (
    <div className="min-h-screen py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-24 space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Badge className="bg-primary/10 text-primary border-none px-6 py-2 rounded-full flex items-center gap-3 uppercase tracking-widest text-[10px] font-black">
              <Sparkles className="h-3 w-3" /> Intellectual Sanctuary
            </Badge>
          </motion.div>
          <h1 className="text-5xl md:text-8xl font-bold font-serif max-w-4xl leading-[0.9] tracking-tighter">
            Mindful <span className="text-primary italic">Perspectives</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-medium">
            A curated collection of deep-dives, clinical insights, and community stories designed to illuminate the path to recovery.
          </p>
          
          <div className="w-full max-w-2xl relative mt-8">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search by topic, author, or keyword..." 
              className="pl-14 h-16 rounded-[2rem] bg-muted/30 border-primary/10 shadow-2xl text-lg focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
        </div>

        {/* Featured Post - Ultra Unique Layout */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-[3rem] overflow-hidden shadow-2xl border border-primary/5 bg-card">
            <div className="lg:col-span-7 relative h-[500px] lg:h-auto overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=1000" 
                alt="Featured Post" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent lg:hidden" />
              <div className="absolute bottom-8 left-8 lg:hidden text-white">
                <Badge className="bg-primary mb-4">Featured Narrative</Badge>
                <h2 className="text-3xl font-bold font-serif">The Science of Resilience</h2>
              </div>
            </div>
            <div className="lg:col-span-5 p-12 lg:p-20 flex flex-col justify-center space-y-8 bg-primary text-primary-foreground relative">
              <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                <BookOpen className="w-48 h-48 -rotate-12" />
              </div>
              <div className="space-y-4">
                <Badge variant="outline" className="text-white border-white/30 uppercase tracking-widest text-[10px]">Scientific Review</Badge>
                <h2 className="text-4xl md:text-5xl font-bold font-serif leading-[1.1]">The Architecture of Hope</h2>
                <p className="text-lg opacity-80 leading-relaxed font-light">
                  How neuroplasticity allows us to rebuild our emotional foundations after trauma. A comprehensive guide to the physiological side of recovery.
                </p>
              </div>
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <div className="h-14 w-14 rounded-2xl bg-white/10 flex items-center justify-center text-white font-bold border border-white/20">
                  DC
                </div>
                <div>
                  <p className="font-bold">Dr. David Carlson</p>
                  <p className="text-xs opacity-60 uppercase tracking-widest font-black">Lead Neuroscientist</p>
                </div>
              </div>
              <Button size="lg" variant="secondary" className="rounded-full h-14 font-black uppercase tracking-widest text-xs shadow-xl" asChild>
                <a href="#">Expand Article <ArrowRight className="ml-2 w-4 h-4" /></a>
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Post Grid with Interactivity */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {posts.map((post, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Card className="h-full border-none shadow-none bg-transparent flex flex-col">
                <div className="relative h-80 rounded-[2.5rem] overflow-hidden mb-8 shadow-xl group-hover:shadow-2xl transition-all duration-500">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-6 right-6">
                    <button className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center text-white hover:bg-primary transition-colors">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="absolute bottom-6 left-6">
                    <Badge className="bg-white/90 text-primary border-none shadow-sm font-black px-4 py-1">
                      {post.category}
                    </Badge>
                  </div>
                </div>
                <div className="px-2 space-y-4">
                  <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
                    <span className="flex items-center gap-1.5 text-primary"><Calendar className="h-3 w-3" /> {post.date}</span>
                    <span className="flex items-center gap-1.5"><Clock className="h-3 w-3" /> {post.readTime}</span>
                  </div>
                  <h3 className="text-2xl font-bold font-serif group-hover:text-primary transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="pt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-muted overflow-hidden border border-foreground/5">
                        <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${post.author}`} alt={post.author} />
                      </div>
                      <span className="text-xs font-bold italic">{post.author}</span>
                    </div>
                    <Button variant="ghost" className="rounded-full group-hover:bg-primary/5 group-hover:text-primary transition-all p-0 h-10 w-10">
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Dynamic CTA */}
        <section className="mt-40 relative">
          <div className="absolute inset-0 bg-secondary/5 rounded-[4rem] -z-10" />
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
            <div className="p-12 lg:p-24 space-y-10">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-6xl font-bold font-serif tracking-tighter">Become a <br /><span className="text-secondary italic underline underline-offset-8">Contributor</span></h2>
                <p className="text-xl text-muted-foreground leading-relaxed font-medium">
                  We believe every voice adds a unique note to the symphony of recovery. Share your expertise or your personal journey with our global community.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-6">
                <Button size="lg" className="rounded-full px-10 h-16 shadow-2xl bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                  Apply to Write <MessageCircle className="ml-2 w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-10 h-16 border-secondary/20 hover:bg-secondary/5">
                  View Guidelines
                </Button>
              </div>
            </div>
            <div className="hidden lg:block p-12">
              <div className="aspect-square bg-white rounded-[3rem] shadow-inner border border-foreground/5 p-12 relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-4 border-dashed border-secondary/20 rounded-full animate-[spin_30s_linear_infinite]" />
                <div className="relative h-full w-full flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="h-24 w-24 bg-secondary/10 rounded-3xl flex items-center justify-center mx-auto text-secondary shadow-lg">
                      <Sparkles className="w-12 h-12" />
                    </div>
                    <p className="font-serif text-3xl font-bold">Inspire Others</p>
                    <p className="text-muted-foreground uppercase tracking-widest text-[10px] font-black">120+ Published Authors</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
