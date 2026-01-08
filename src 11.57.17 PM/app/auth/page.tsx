"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Mail, Lock, User, ArrowRight, Github, Chrome, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        toast.success('Welcome back!')
        router.push('/')
      } else {
        const { error } = await supabase.auth.signUp({ 
          email, 
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          }
        })
        if (error) throw error
        toast.success('Check your email to confirm your account!')
      }
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-muted/20 relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-secondary/10 rounded-full blur-[150px] animate-pulse delay-700" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-background rounded-[3rem] shadow-2xl overflow-hidden border"
      >
        {/* Visual Side */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-primary text-primary-foreground relative">
          <div className="relative z-10">
            <Link href="/" className="flex items-center gap-2 mb-12">
              <div className="bg-white p-1 rounded-full">
                <Heart className="w-5 h-5 text-primary fill-primary" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tighter text-white">Second Sunrise</span>
            </Link>
            <h2 className="text-5xl font-bold font-serif mb-6 leading-[1.1]">Join a global <br />network of hope.</h2>
            <p className="text-lg opacity-80 max-w-xs leading-relaxed">
              Create an account to participate in community discussions, track your progress, and save your favorite resources.
            </p>
          </div>

          <div className="relative z-10 space-y-6">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-primary bg-muted overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 123}`} alt="User" />
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-primary bg-secondary flex items-center justify-center text-[10px] font-bold">
                +12k
              </div>
            </div>
            <p className="text-sm font-medium opacity-80 uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> 100% Secure & Confidential
            </p>
          </div>

          {/* Abstract Circle Decoration */}
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-y-1/2 translate-x-1/2 blur-3xl" />
        </div>

        {/* Form Side */}
        <div className="p-8 lg:p-16 flex flex-col justify-center">
          <div className="mb-8">
            <Badge className="mb-4 bg-primary/10 text-primary border-none">Authentication</Badge>
            <h1 className="text-4xl font-bold font-serif mb-2">{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
            <p className="text-muted-foreground">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-primary font-bold hover:underline underline-offset-4"
              >
                {isLogin ? 'Sign up' : 'Login'}
              </button>
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest opacity-60 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  type="email" 
                  placeholder="name@example.com" 
                  className="pl-12 h-14 rounded-2xl bg-muted/30 border-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest opacity-60 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  type="password" 
                  placeholder="••••••••" 
                  className="pl-12 h-14 rounded-2xl bg-muted/30 border-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <Button className="w-full h-14 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20" disabled={loading}>
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>{isLogin ? 'Login' : 'Create Account'} <ArrowRight className="ml-2 w-5 h-5" /></>
              )}
            </Button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-background px-4 text-muted-foreground font-bold tracking-widest">Or continue with</span></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-14 rounded-2xl font-bold gap-3 border-muted-foreground/10 hover:bg-muted/50">
              <Chrome className="w-5 h-5" /> Google
            </Button>
            <Button variant="outline" className="h-14 rounded-2xl font-bold gap-3 border-muted-foreground/10 hover:bg-muted/50">
              <Github className="w-5 h-5" /> GitHub
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
