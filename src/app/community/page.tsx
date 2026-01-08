"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { MessageSquare, Users, TrendingUp, Sparkles, Search, Plus, ThumbsUp, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { toast } from "sonner"

const categories = [
  { name: "General Support", icon: Users, count: "1.2k posts", color: "bg-blue-500" },
  { name: "Success Stories", icon: Sparkles, count: "850 posts", color: "bg-amber-500" },
  { name: "Coping Skills", icon: TrendingUp, count: "2.4k posts", color: "bg-emerald-500" },
  { name: "Q&A with Experts", icon: MessageSquare, count: "420 posts", color: "bg-purple-500" }
]

const recentDiscussions = [
  {
    title: "How do you handle panic attacks in public?",
    author: "Alex R.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    replies: 24,
    likes: 156,
    category: "Coping Skills",
    time: "2h ago"
  },
  {
    title: "Finally completed my first week of therapy!",
    author: "Sarah M.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    replies: 42,
    likes: 312,
    category: "Success Stories",
    time: "5h ago"
  },
  {
    title: "Looking for mindful breathing recommendations",
    author: "Jamie L.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jamie",
    replies: 12,
    likes: 45,
    category: "General Support",
    time: "1d ago"
  }
]

export default function CommunityPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-2xl"
          >
            <Badge className="mb-4 bg-secondary/10 text-secondary hover:bg-secondary/20 border-none px-4 py-1">Support Community</Badge>
            <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6">You&apos;re Among Friends</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Connect with a global community of individuals who understand the journey. Share your story, find advice, or just listen.
            </p>
          </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex gap-4 w-full md:w-auto"
            >
              <Button 
                size="lg" 
                className="rounded-full px-8 flex-1 md:flex-none h-14 shadow-lg shadow-primary/20"
                onClick={() => toast.info("Discussion feature coming soon! We are currently in read-only mode for the competition.")}
              >
                <Plus className="mr-2 h-5 w-5" /> Start Discussion
              </Button>
            </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Feed */}
          <div className="lg:col-span-8 space-y-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Search discussions, topics, or members..." 
                className="pl-12 h-14 rounded-2xl bg-muted/30 border-none shadow-inner text-lg"
              />
            </div>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold font-serif flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-primary" /> Trending Discussions
              </h2>
              <div className="space-y-4">
                {recentDiscussions.map((post, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="border-none shadow-sm hover:shadow-md transition-all cursor-pointer group bg-card">
                      <CardContent className="p-6">
                        <div className="flex gap-4">
                          <Avatar className="h-12 w-12 border-2 border-background shadow-sm">
                            <AvatarImage src={post.avatar} />
                            <AvatarFallback>{post.author[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 space-y-2">
                            <div className="flex justify-between items-start">
                              <Badge variant="secondary" className="text-[10px] font-bold uppercase tracking-wider mb-2">
                                {post.category}
                              </Badge>
                              <span className="text-xs text-muted-foreground">{post.time}</span>
                            </div>
                            <h3 className="text-xl font-bold group-hover:text-primary transition-colors leading-tight">
                              {post.title}
                            </h3>
                            <div className="flex items-center justify-between pt-2">
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="font-medium text-foreground">by {post.author}</span>
                                <div className="flex items-center gap-1">
                                  <MessageCircle className="h-4 w-4" /> {post.replies}
                                </div>
                                <div className="flex items-center gap-1">
                                  <ThumbsUp className="h-4 w-4" /> {post.likes}
                                </div>
                              </div>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="rounded-full group-hover:bg-primary/10 group-hover:text-primary"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toast.info("Thread access coming soon!");
                                  }}
                                >
                                  Join Thread
                                </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <Card className="border-none shadow-xl bg-foreground text-background overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Users className="h-32 w-32" />
              </div>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Categories</CardTitle>
                <CardDescription className="text-background/60">Find the right space for you</CardDescription>
              </CardHeader>
                <CardContent className="space-y-3">
                  {categories.map((cat, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group"
                      onClick={() => toast.info(`${cat.name} category coming soon!`)}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`h-10 w-10 rounded-xl ${cat.color} flex items-center justify-center text-white`}>
                          <cat.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-bold group-hover:text-primary transition-colors">{cat.name}</p>
                          <p className="text-xs text-background/60">{cat.count}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
            </Card>

            <Card className="border-none shadow-xl bg-primary/5">
              <CardHeader>
                <CardTitle className="text-lg font-serif">Community Guidelines</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  "Be kind and empathetic",
                  "No professional medical advice",
                  "Respect privacy & anonymity",
                  "No hate speech or harassment"
                ].map((rule, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <p>{rule}</p>
                  </div>
                ))}
                  <Button 
                    variant="link" 
                    className="p-0 text-primary font-bold"
                    onClick={() => toast.info("Full guidelines document coming soon!")}
                  >
                    Read Full Rules
                  </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
