"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { 
  Phone, ExternalLink, Info, ShieldAlert, Heart, Activity, Globe, Users, 
  Baby, GraduationCap, Briefcase, Book, Video, Headphones, MapPin, 
  CheckCircle, AlertTriangle, Lightbulb, Zap, Moon, Sun, Wind, ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const disorders = [
  {
    id: "anxiety",
    title: "Anxiety Disorders",
    description: "Anxiety disorders involve more than temporary worry or fear. For people with an anxiety disorder, the anxiety does not go away and can get worse over time.",
    symptoms: ["Restlessness", "Difficulty concentrating", "Irritability", "Muscle tension", "Sleep disturbances", "Panic attacks"],
    resources: ["Mindfulness exercises", "Cognitive Behavioral Therapy (CBT)", "Deep breathing techniques", "Grounding 5-4-3-2-1 technique"],
    steps: ["Practice grounding", "Limit caffeine", "Consult a therapist", "Establish a routine"]
  },
  {
    id: "depression",
    title: "Depressive Disorders",
    description: "Depression (major depressive disorder) is a common and serious medical illness that negatively affects how you feel, the way you think and how you act.",
    symptoms: ["Persistent sad or 'empty' mood", "Loss of interest in hobbies", "Decreased energy", "Feelings of worthlessness", "Thoughts of death or suicide"],
    resources: ["Psychotherapy", "Light therapy", "Exercise and nutrition planning", "Peer support groups"],
    steps: ["Reach out to a friend", "Set micro-goals", "Ensure 8h sleep", "Walk in sunlight"]
  },
  {
    id: "ptsd",
    title: "Post-Traumatic Stress Disorder (PTSD)",
    description: "PTSD is a disorder that develops in some people who have experienced a shocking, scary, or dangerous event.",
    symptoms: ["Flashbacks", "Bad dreams", "Frightening thoughts", "Avoidance of places or objects", "Being easily startled"],
    resources: ["Trauma-focused CBT", "Eye Movement Desensitization and Reprocessing (EMDR)", "Group therapy", "Art & music therapy"],
    steps: ["Identify triggers", "Establish safety", "Professional EMDR", "Join a support group"]
  },
  {
    id: "bipolar",
    title: "Bipolar Disorder",
    description: "Bipolar disorder is a mental health condition that causes extreme mood swings that include emotional highs (mania or hypomania) and lows (depression).",
    symptoms: ["Abnormally upbeat", "Decreased need for sleep", "Unusual talkativeness", "Racing thoughts", "Poor decision-making"],
    resources: ["Mood tracking apps", "Interpersonal and social rhythm therapy (IPSRT)", "Family-focused therapy"],
    steps: ["Stabilize sleep", "Track daily moods", "Medication management", "Avoid substances"]
  },
  {
    id: "ocd",
    title: "Obsessive-Compulsive Disorder (OCD)",
    description: "OCD is a common, chronic, and long-lasting disorder in which a person has uncontrollable, reoccurring thoughts (obsessions) and/or behaviors (compulsions).",
    symptoms: ["Fear of germs", "Aggressive thoughts", "Symmetry/Order", "Excessive cleaning", "Compulsive counting"],
    resources: ["Exposure and Response Prevention (ERP)", "Inference-based CBT", "Intensive outpatient programs"],
    steps: ["Delay compulsions", "Limit reassurances", "Practice ERP", "Find OCD-specialist"]
  },
  {
    id: "eating-disorders",
    title: "Eating Disorders",
    description: "Eating disorders are serious and sometimes fatal illnesses that cause severe disturbances to a person’s eating behaviors.",
    symptoms: ["Distorted body image", "Restricted eating", "Binge eating", "Purging behaviors", "Obsession with weight"],
    resources: ["Nutritional counseling", "Medical monitoring", "Family-based treatment (FBT)"],
    steps: ["Consult a doctor", "Assemble care team", "Avoid body-checking", "Regular meal times"]
  }
]

const selfCareTools = [
  {
    title: "Box Breathing",
    desc: "Inhale 4s, Hold 4s, Exhale 4s, Hold 4s.",
    icon: Wind,
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    title: "Journaling",
    desc: "Write down 3 things you're grateful for today.",
    icon: Book,
    color: "text-amber-500",
    bg: "bg-amber-50"
  },
  {
    title: "Grounding",
    desc: "Acknowledge 5 things you see, 4 you can touch.",
    icon: Zap,
    color: "text-emerald-500",
    bg: "bg-emerald-50"
  },
  {
    title: "Sleep Hygiene",
    desc: "No screens 1 hour before bed, cool dark room.",
    icon: Moon,
    color: "text-purple-500",
    bg: "bg-purple-50"
  }
]

const helplines = [
  { name: "National Suicide Prevention Lifeline", number: "988", description: "Free and confidential support, 24/7.", type: "Emergency" },
  { name: "Crisis Text Line", number: "Text HOME to 741741", description: "Volunteer Crisis Counselor, 24/7.", type: "Crisis" },
  { name: "Trevor Project (LGBTQ+)", number: "1-866-488-7386", description: "Crisis intervention for youth.", type: "Specialized" },
  { name: "SAMHSA Help Line", number: "1-800-662-4357", description: "Treatment referral and info service.", type: "Information" }
]

const mediaResources = {
  books: [
    { title: "The Body Keeps the Score", author: "Bessel van der Kolk", type: "Trauma" },
    { title: "Feeling Good", author: "David D. Burns", type: "Depression/CBT" },
    { title: "Maybe You Should Talk to Someone", author: "Lori Gottlieb", type: "Therapy" }
  ],
  podcasts: [
    { title: "The Savvy Psychologist", host: "Dr. Jade Wu", focus: "Evidence-based info" },
    { title: "Unlocking Us", host: "Brené Brown", focus: "Vulnerability & Connection" },
    { title: "Therapy for Black Girls", host: "Dr. Joy Harden Bradford", focus: "Mental Wellness" }
  ],
  apps: [
    { title: "Headspace", focus: "Meditation & Sleep" },
    { title: "Daylio", focus: "Mood & Activity Tracking" },
    { title: "BetterHelp", focus: "Online Therapy" }
  ]
}

export default function ResourcesPage() {
  return (
    <div className="min-h-screen py-20 bg-background selection:bg-primary/20">
      <div className="container mx-auto px-4">
        {/* Header Section - Ultra Dense */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24 max-w-4xl mx-auto space-y-6"
        >
          <Badge className="bg-primary/10 text-primary border-none px-6 py-2 rounded-full uppercase tracking-[0.2em] text-[10px] font-black">
            The Comprehensive Sanctuary
          </Badge>
          <h1 className="text-5xl md:text-8xl font-bold font-serif tracking-tighter leading-[0.9]">
            Deep <span className="text-primary italic">Intelligence</span> <br />For Healing
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed font-medium">
            Explore our high-density repository of clinical insights, therapeutic tools, and immediate support protocols. Knowledge is the foundation of resilience.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-6">
            <Button variant="outline" className="rounded-full px-8" asChild>
              <a href="#emergency">Emergency Protocol</a>
            </Button>
            <Button variant="outline" className="rounded-full px-8" asChild>
              <a href="#disorders">Condition Guide</a>
            </Button>
            <Button variant="outline" className="rounded-full px-8" asChild>
              <a href="#tools">Self-Care Toolkit</a>
            </Button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-32">
            
            {/* Self-Care Quick Tools */}
            <section id="tools">
              <div className="flex items-center gap-4 mb-12">
                <div className="h-12 w-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary shadow-sm">
                  <Zap className="h-6 w-6" />
                </div>
                <h2 className="text-4xl font-bold font-serif tracking-tight">Immediate Action Toolkit</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {selfCareTools.map((tool, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    className={`p-6 rounded-3xl ${tool.bg} border border-foreground/5 space-y-4`}
                  >
                    <tool.icon className={`h-8 w-8 ${tool.color}`} />
                    <h3 className="font-bold">{tool.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{tool.desc}</p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Disorder Knowledge Base - RE-ENGINEERED */}
            <section id="disorders">
              <div className="flex items-center gap-4 mb-12">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-sm">
                  <Book className="h-6 w-6" />
                </div>
                <h2 className="text-4xl font-bold font-serif tracking-tight">Condition Intelligence</h2>
              </div>

              <Accordion type="single" collapsible className="space-y-6">
                {disorders.map((disorder) => (
                  <AccordionItem 
                    key={disorder.id} 
                    value={disorder.id}
                    className="border-none rounded-[2.5rem] bg-card shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden px-4"
                  >
                    <AccordionTrigger className="text-2xl font-bold font-serif hover:no-underline py-10 px-6">
                      <div className="flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        {disorder.title}
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-12 px-6 space-y-12">
                      <div className="p-8 bg-muted/30 rounded-[2rem] text-lg leading-relaxed border-l-4 border-primary">
                        {disorder.description}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="space-y-4">
                          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary flex items-center gap-2 px-1">
                            <Activity className="h-3 w-3" /> Warning Signs
                          </h4>
                          <ul className="space-y-2">
                            {disorder.symptoms.map((s, i) => (
                              <li key={i} className="p-3 rounded-xl bg-secondary/5 text-sm font-medium border border-secondary/5 flex items-center gap-3">
                                <AlertTriangle className="h-4 w-4 text-secondary/40" /> {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="space-y-4">
                          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary flex items-center gap-2 px-1">
                            <Lightbulb className="h-3 w-3" /> Evidence-Based Care
                          </h4>
                          <ul className="space-y-2">
                            {disorder.resources.map((r, i) => (
                              <li key={i} className="p-3 rounded-xl bg-primary/5 text-sm font-medium border border-primary/5 flex items-center gap-3">
                                <CheckCircle className="h-4 w-4 text-primary/40" /> {r}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-4">
                          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground flex items-center gap-2 px-1">
                            <Zap className="h-3 w-3" /> Recommended Steps
                          </h4>
                          <ul className="space-y-2">
                            {disorder.steps.map((step, i) => (
                              <li key={i} className="p-3 rounded-xl bg-muted text-sm font-black italic flex items-center gap-3">
                                <span className="opacity-20">{i+1}.</span> {step}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      
                      <Button className="w-full h-16 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl" variant="default" asChild>
                        <a href="https://www.nimh.nih.gov" target="_blank">
                          Access Professional Research Library <ExternalLink className="ml-2 w-4 h-4" />
                        </a>
                      </Button>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>

            {/* Media Library */}
            <section className="p-12 rounded-[4rem] bg-foreground text-background relative overflow-hidden">
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <Headphones className="w-64 h-64 rotate-12" />
              </div>
              <div className="relative z-10">
                <h2 className="text-4xl font-bold font-serif mb-12">The Healing Library</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  <div className="space-y-6">
                    <h3 className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-2">
                      <Book className="h-4 w-4" /> Books
                    </h3>
                    <div className="space-y-4">
                      {mediaResources.books.map((b, i) => (
                        <div key={i} className="border-b border-white/10 pb-4">
                          <p className="font-bold text-sm">{b.title}</p>
                          <p className="text-[10px] opacity-40 uppercase tracking-widest">{b.author} • {b.type}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-xs font-black uppercase tracking-widest text-secondary flex items-center gap-2">
                      <Headphones className="h-4 w-4" /> Podcasts
                    </h3>
                    <div className="space-y-4">
                      {mediaResources.podcasts.map((p, i) => (
                        <div key={i} className="border-b border-white/10 pb-4">
                          <p className="font-bold text-sm">{p.title}</p>
                          <p className="text-[10px] opacity-40 uppercase tracking-widest">{p.host} • {p.focus}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-xs font-black uppercase tracking-widest text-emerald-500 flex items-center gap-2">
                      <Zap className="h-4 w-4" /> Tools & Apps
                    </h3>
                    <div className="space-y-4">
                      {mediaResources.apps.map((a, i) => (
                        <div key={i} className="border-b border-white/10 pb-4">
                          <p className="font-bold text-sm">{a.title}</p>
                          <p className="text-[10px] opacity-40 uppercase tracking-widest">{a.focus}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar Area */}
          <div className="lg:col-span-4 space-y-12">
            <div className="sticky top-24 space-y-12">
              
              {/* Emergency Sidebar */}
              <Card id="emergency" className="rounded-[3rem] border-none shadow-2xl bg-primary text-primary-foreground overflow-hidden relative p-10">
                <div className="absolute -top-10 -right-10 opacity-10">
                  <ShieldAlert className="w-64 h-64" />
                </div>
                <Badge className="mb-6 bg-white/20 text-white border-white/30 backdrop-blur-xl">Critical Support</Badge>
                <h3 className="text-4xl font-bold font-serif mb-8 leading-none">Emergency Protocol</h3>
                <div className="space-y-8 relative z-10">
                  {helplines.map((help, i) => (
                    <div key={i} className="space-y-2 group">
                      <p className="text-[9px] font-black uppercase tracking-[0.4em] opacity-60 ml-1">{help.name}</p>
                      <div className="p-5 bg-white/10 rounded-2xl flex items-center justify-between font-mono text-2xl font-bold border border-white/10 hover:bg-white/20 transition-all cursor-pointer shadow-lg">
                        {help.number}
                        <Phone className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                      </div>
                      <p className="text-[10px] opacity-40 font-medium px-1">{help.description}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-12 pt-12 border-t border-white/10 space-y-6">
                  <p className="text-xs opacity-80 leading-relaxed font-bold italic">If you are in immediate danger, please do not browse this site. Call 911 or go to the nearest emergency room.</p>
                  <Button variant="secondary" className="w-full h-16 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl" asChild>
                     <a href="https://www.google.com/maps/search/emergency+room+near+me" target="_blank">Locate Nearest Emergency Care</a>
                  </Button>
                </div>
              </Card>

              {/* Local Search Simulation */}
              <Card className="rounded-[3rem] bg-muted/50 border border-foreground/5 p-10 space-y-8">
                <div className="flex items-center gap-4">
                  <MapPin className="h-6 w-6 text-primary" />
                  <h4 className="font-bold font-serif text-2xl">Local Support</h4>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                  We&apos;ve integrated with Google Maps to help you find licensed therapists and mental health clinics in your immediate vicinity.
                </p>
                <Button className="w-full h-14 rounded-full font-bold shadow-lg" variant="outline" asChild>
                  <a href="https://www.google.com/maps/search/mental+health+clinic+near+me" target="_blank">Search Local Clinics</a>
                </Button>
              </Card>

              {/* Diversity Links */}
              <div className="p-10 rounded-[3rem] bg-secondary/5 border border-secondary/10 space-y-8">
                <h4 className="font-bold font-serif text-2xl flex items-center gap-3">
                  <Users className="h-6 w-6 text-secondary" /> Specialty Paths
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { label: "Youth & Students", icon: GraduationCap },
                    { label: "LGBTQ+ Community", icon: Heart },
                    { label: "Workplace Wellness", icon: Briefcase },
                    { label: "Global/Cultural", icon: Globe }
                  ].map((path, idx) => (
                    <button key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-white border border-secondary/10 hover:border-secondary transition-all group">
                      <div className="flex items-center gap-3">
                        <path.icon className="h-4 w-4 text-secondary/60 group-hover:text-secondary" />
                        <span className="text-sm font-bold">{path.label}</span>
                      </div>
                      <ChevronRight className="h-4 w-4 opacity-20 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
      
      {/* Final Dense Content Section */}
      <section className="py-40 bg-muted/20 mt-32">
        <div className="container mx-auto px-4 text-center space-y-12">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold font-serif">Community Resources</h2>
            <p className="text-muted-foreground leading-relaxed">
              Healing happens in connection. Join our community to access peer-vetted resources and shared stories.
            </p>
          </div>
          <div className="flex justify-center gap-6">
             <Button size="lg" className="rounded-full px-12 h-16 shadow-2xl" asChild>
                <Link href="/community">Join Community Forum</Link>
             </Button>
             <Button size="lg" variant="outline" className="rounded-full px-12 h-16" asChild>
                <Link href="/blog">Read Success Stories</Link>
             </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

import { ChevronRight } from "lucide-react"
import Link from "next/link"
