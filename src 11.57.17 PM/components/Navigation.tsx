"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Sun, Menu, X, Heart, Calendar, MessageSquare, BookOpen, Users, User, LogOut, ShieldCheck } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navItems = [
  { name: "Home", href: "/", icon: Heart },
  { name: "Resources", href: "/resources", icon: Users },
  { name: "Scheduler", href: "/scheduler", icon: Calendar },
  { name: "Community", href: "/community", icon: MessageSquare },
  { name: "Blog", href: "/blog", icon: BookOpen },
]

export function Navigation() {
  const pathname = usePathname()
  const router = useRouter()
  const [isOpen, setIsOpen] = React.useState(false)
  const [user, setUser] = React.useState<any>(null)
  const supabase = createClient()

  React.useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.refresh()
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl transition-all duration-300">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="rounded-full bg-primary p-1.5 transition-transform group-hover:rotate-12">
              <Sun className="h-6 w-6 text-primary-foreground fill-primary-foreground/20" />
            </div>
            <span className="font-serif text-2xl font-bold tracking-tighter text-foreground">
              Second Sunrise
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-bold uppercase tracking-widest transition-all duration-200 hover:text-primary",
                    isActive ? "text-primary" : "text-muted-foreground/60"
                  )}
                >
                  <span className="relative z-10">{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-primary/5 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
            
            <div className="ml-6 flex items-center gap-4 border-l pl-6 border-foreground/10">
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full border-2 border-primary/20 p-0 overflow-hidden hover:border-primary/50 transition-colors">
                      <Avatar className="h-full w-full">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} />
                        <AvatarFallback>{user.email?.[0].toUpperCase()}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 mt-2 rounded-2xl border-none shadow-2xl" align="end">
                    <DropdownMenuLabel className="font-serif text-lg">My Account</DropdownMenuLabel>
                    <p className="text-[10px] px-2 text-muted-foreground font-black uppercase tracking-widest mb-2">{user.email}</p>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="rounded-xl h-10 gap-3 cursor-pointer">
                      <User className="w-4 h-4" /> Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem className="rounded-xl h-10 gap-3 cursor-pointer">
                      <ShieldCheck className="w-4 h-4" /> Verified Status
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      onClick={handleSignOut}
                      className="rounded-xl h-10 gap-3 cursor-pointer text-red-500 focus:text-red-500 focus:bg-red-50"
                    >
                      <LogOut className="w-4 h-4" /> Sign out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button size="sm" className="rounded-full px-6 font-bold uppercase tracking-widest text-[10px]" asChild>
                  <Link href="/auth">Login</Link>
                </Button>
              )}
              <Button size="sm" className="rounded-full px-6 font-bold uppercase tracking-widest text-[10px] bg-secondary text-secondary-foreground hover:bg-secondary/80" asChild>
                <Link href="/scheduler">Get Help</Link>
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
             {user && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} />
                  <AvatarFallback>{user.email?.[0].toUpperCase()}</AvatarFallback>
                </Avatar>
              )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground h-10 w-10 rounded-full bg-muted/50"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                    <X className="h-5 w-5" />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                    <Menu className="h-5 w-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-b bg-background overflow-hidden"
          >
            <div className="flex flex-col space-y-1 p-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center space-x-4 rounded-2xl px-4 py-4 text-sm font-black uppercase tracking-[0.2em] transition-all",
                    pathname === item.href
                      ? "bg-primary text-primary-foreground shadow-xl shadow-primary/20"
                      : "text-muted-foreground hover:bg-muted"
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              ))}
              <div className="pt-4 grid grid-cols-2 gap-3">
                {user ? (
                   <Button variant="outline" className="w-full rounded-2xl h-14 font-black uppercase tracking-widest text-[10px]" onClick={handleSignOut}>
                    Sign Out
                  </Button>
                ) : (
                  <Button variant="outline" className="w-full rounded-2xl h-14 font-black uppercase tracking-widest text-[10px]" asChild onClick={() => setIsOpen(false)}>
                    <Link href="/auth">Login</Link>
                  </Button>
                )}
                <Button className="w-full rounded-2xl h-14 font-black uppercase tracking-widest text-[10px]" asChild onClick={() => setIsOpen(false)}>
                  <Link href="/scheduler">Get Help</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
