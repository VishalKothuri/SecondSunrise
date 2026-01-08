"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Shield, Eye, Lock, Globe, FileText, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen py-20 bg-background selection:bg-primary/20">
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
          <Badge className="bg-primary/10 text-primary border-none px-4 py-1">Legal & Privacy</Badge>
          <h1 className="text-5xl md:text-7xl font-bold font-serif tracking-tighter leading-none">Privacy <br /><span className="text-primary italic">Sanctuary</span></h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Your trust is our most valuable asset. Learn how we protect your data and maintain the confidentiality of your journey.
          </p>
        </motion.div>

        <div className="space-y-12">
          <section className="p-8 rounded-[2.5rem] bg-muted/30 border border-foreground/5">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <Shield className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold font-serif">Data Protection</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We employ military-grade encryption for all data transmitted through our platform. Your personal information, session notes, and community interactions are stored in secure, encrypted databases.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "End-to-end encryption",
                "Anonymous participation",
                "Secure cloud storage",
                "Regular security audits"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-sm font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" /> {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Transparency", icon: Eye, desc: "We are open about what data we collect and why we need it." },
                { title: "Control", icon: Lock, desc: "You have full control over your data and can delete your account at any time." },
                { title: "Global Compliance", icon: Globe, desc: "We adhere to GDPR, HIPAA, and CCPA standards for health data." }
              ].map((item, idx) => (
                <div key={idx} className="p-6 rounded-3xl border border-foreground/5 hover:bg-muted/50 transition-colors">
                  <item.icon className="h-8 w-8 text-primary mb-4" />
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="prose prose-slate dark:prose-invert max-w-none space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold font-serif flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" /> Full Policy Details
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Last updated: January 8, 2026. This policy outlines how Second Sunrise collects, uses, and shares your information when you use our website and services.
              </p>
              <div className="space-y-6 text-sm text-muted-foreground">
                <p>
                  1. Information We Collect: We collect information you provide directly to us, such as when you create an account, fill out a form, or communicate with us through our AI companion Riley.
                </p>
                <p>
                  2. Use of Information: We use the information we collect to provide, maintain, and improve our services, to develop new services, and to protect Second Sunrise and our users.
                </p>
                <p>
                  3. Sharing of Information: We do not share your personal information with third parties except as described in this policy, such as with your consent or for legal reasons.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
