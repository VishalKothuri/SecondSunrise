"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Send, MessageCircle, Heart, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { toast } from "sonner"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("Message sent! Our team will reach out soon.")
  }

  return (
    <div className="min-h-screen py-20 bg-background selection:bg-primary/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-20 space-y-6"
        >
          <Button variant="ghost" asChild className="rounded-full mb-4">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
            </Link>
          </Button>
          <Badge className="bg-primary/10 text-primary border-none px-4 py-1">Contact Us</Badge>
          <h1 className="text-5xl md:text-8xl font-bold font-serif tracking-tighter leading-[0.9]">We&apos;re here to <br /><span className="text-primary italic">Listen</span></h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-medium">
            Whether you have a question about our resources, need technical support, or want to share your journey, we&apos;re just a message away.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 max-w-7xl mx-auto">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="grid grid-cols-1 gap-6">
              {[
                { title: "General Inquiries", detail: "hello@secondsunrise.health", icon: Mail, color: "text-blue-500" },
                { title: "Support Line", detail: "+1 (888) 555-0123", icon: Phone, color: "text-emerald-500" },
                { title: "Mailing Address", detail: "123 Serenity Way, Austin, TX 78701", icon: MapPin, color: "text-rose-500" }
              ].map((item, idx) => (
                <Card key={idx} className="border-none shadow-sm bg-muted/30 rounded-[2rem] overflow-hidden group hover:bg-muted/50 transition-colors">
                  <CardContent className="p-8 flex items-center gap-6">
                    <div className={`h-14 w-14 rounded-2xl bg-white flex items-center justify-center shadow-sm ${item.color}`}>
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest opacity-40 mb-1">{item.title}</p>
                      <p className="font-bold text-lg">{item.detail}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="p-10 rounded-[3rem] bg-primary text-primary-foreground relative overflow-hidden">
              <div className="relative z-10 space-y-6">
                <div className="h-16 w-16 rounded-3xl bg-white/10 flex items-center justify-center backdrop-blur-xl border border-white/20">
                  <Heart className="h-8 w-8 text-white fill-white" />
                </div>
                <h3 className="text-3xl font-bold font-serif">Need immediate help?</h3>
                <p className="opacity-80 leading-relaxed font-medium">
                  If you are experiencing a mental health emergency, please don&apos;t wait for an email response.
                </p>
                <Button variant="secondary" className="w-full h-14 rounded-2xl font-black text-xs uppercase tracking-widest" asChild>
                  <Link href="/resources">Access Emergency Protocol</Link>
                </Button>
              </div>
              <div className="absolute top-0 right-0 p-10 opacity-10">
                <MessageCircle className="h-40 w-40" />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <Card className="border-none shadow-2xl rounded-[3rem] p-8 lg:p-12">
              <CardContent className="p-0">
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label htmlFor="first-name" className="text-xs font-black uppercase tracking-widest opacity-60 ml-1">First Name</Label>
                      <Input id="first-name" placeholder="Jane" className="h-14 rounded-2xl bg-muted/30 border-none shadow-inner" required />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="last-name" className="text-xs font-black uppercase tracking-widest opacity-60 ml-1">Last Name</Label>
                      <Input id="last-name" placeholder="Doe" className="h-14 rounded-2xl bg-muted/30 border-none shadow-inner" required />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest opacity-60 ml-1">Email Address</Label>
                    <Input id="email" type="email" placeholder="jane@example.com" className="h-14 rounded-2xl bg-muted/30 border-none shadow-inner" required />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="subject" className="text-xs font-black uppercase tracking-widest opacity-60 ml-1">Subject</Label>
                    <Input id="subject" placeholder="How can we help?" className="h-14 rounded-2xl bg-muted/30 border-none shadow-inner" required />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="message" className="text-xs font-black uppercase tracking-widest opacity-60 ml-1">Message</Label>
                    <Textarea id="message" placeholder="Tell us more about your inquiry..." className="min-h-[200px] rounded-3xl bg-muted/30 border-none shadow-inner p-6" required />
                  </div>

                  <Button type="submit" className="w-full h-16 rounded-full text-lg font-bold shadow-xl shadow-primary/20 group">
                    Send Message <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
