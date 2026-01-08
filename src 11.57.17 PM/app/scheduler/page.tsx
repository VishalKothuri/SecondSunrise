"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Calendar as CalendarIcon, Clock, ChevronRight, CheckCircle2, User, Mail, MessageSquare, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"
]

export default function SchedulerPage() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = React.useState<string | null>(null)
  const [isSubmitted, setIsSubmitted] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!date || !selectedTime) {
      toast.error("Please select a date and time.")
      return
    }
    setIsSubmitted(true)
    toast.success("Appointment request sent! We'll contact you soon.")
  }

  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-6 max-w-lg"
        >
          <div className="mx-auto w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-8">
            <CheckCircle2 className="h-12 w-12" />
          </div>
          <h1 className="text-4xl font-bold font-serif">Request Received</h1>
          <p className="text-xl text-muted-foreground">
            Thank you for taking this step. One of our compassionate counselors will reach out to you within 24 hours to confirm your session.
          </p>
          <Button variant="outline" onClick={() => setIsSubmitted(false)} className="rounded-full px-8">
            Schedule Another
          </Button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-none px-4 py-1">Online Counseling</Badge>
            <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6">Find Your Calm</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Booking a session is the first step toward healing. Select a time that works for you, and we&apos;ll handle the rest.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Step 1 & 2: Date & Time */}
            <div className="lg:col-span-8 space-y-8">
              <Card className="border-none shadow-xl bg-card overflow-hidden">
                <div className="bg-primary/5 p-6 border-b flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold">1</div>
                  <h3 className="font-bold text-lg">Select Date & Time</h3>
                </div>
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row gap-12 items-center md:items-start justify-center">
                    <div className="shrink-0 bg-background rounded-2xl p-4 border shadow-inner">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-md border-none"
                      />
                    </div>

                    <div className="flex-1 space-y-6 w-full">
                      <div className="flex items-center gap-2 text-muted-foreground mb-4">
                        <Clock className="h-4 w-4" />
                        <span className="text-sm font-medium">Available Time Slots</span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {timeSlots.map((slot) => (
                          <Button
                            key={slot}
                            variant={selectedTime === slot ? "default" : "outline"}
                            className={`rounded-xl py-6 h-auto ${selectedTime === slot ? "shadow-lg shadow-primary/20" : ""}`}
                            onClick={() => setSelectedTime(slot)}
                          >
                            {slot}
                          </Button>
                        ))}
                      </div>
                      {!selectedTime && (
                        <p className="text-sm text-center md:text-left text-muted-foreground italic">
                          Please select a time slot to continue
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-foreground text-background rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-2xl">
                <div className="shrink-0 h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-serif mb-2">Our Promise to You</h4>
                  <p className="text-sm text-background/70 leading-relaxed">
                    Every session is 100% confidential and conducted by licensed professionals. Your safety and comfort are our top priorities. If you need immediate help, please use our 24/7 helplines.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 3: Information Form */}
            <div className="lg:col-span-4">
              <Card className="border-none shadow-xl sticky top-24 overflow-hidden">
                <div className="bg-secondary/5 p-6 border-b flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-white text-sm font-bold">2</div>
                  <h3 className="font-bold text-lg">Your Details</h3>
                </div>
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-bold flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" /> Full Name
                      </Label>
                      <Input id="name" placeholder="John Doe" required className="rounded-xl h-12" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-bold flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" /> Email Address
                      </Label>
                      <Input id="email" type="email" placeholder="john@example.com" required className="rounded-xl h-12" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reason" className="text-sm font-bold">Area of Focus</Label>
                      <Select required>
                        <SelectTrigger className="rounded-xl h-12">
                          <SelectValue placeholder="Select primary concern" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="anxiety">Anxiety Management</SelectItem>
                          <SelectItem value="depression">Depression Support</SelectItem>
                          <SelectItem value="stress">Stress & Burnout</SelectItem>
                          <SelectItem value="relationships">Relationship Counseling</SelectItem>
                          <SelectItem value="other">Other / General Support</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes" className="text-sm font-bold flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-muted-foreground" /> Notes (Optional)
                      </Label>
                      <Textarea
                        id="notes"
                        placeholder="Anything you'd like us to know beforehand..."
                        className="rounded-xl min-h-[100px]"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full rounded-full h-14 text-lg shadow-lg shadow-primary/20 mt-4 group"
                      disabled={!selectedTime}
                    >
                      Request Session <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
