"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Brain, Send, ArrowLeft, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

interface AssessmentData {
  symptoms: string[]
  stressLevel: "low" | "moderate" | "high" | "severe" | null
  sleepQuality: "poor" | "fair" | "good" | null
  socialSupport: "weak" | "moderate" | "strong" | null
  suicidalRisk: boolean
}

export default function AssessmentPage() {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [assessmentComplete, setAssessmentComplete] = useState(false)
  const [assessmentData, setAssessmentData] = useState<AssessmentData>({
    symptoms: [],
    stressLevel: null,
    sleepQuality: null,
    socialSupport: null,
    suicidalRisk: false,
  })
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Initialize with first message
    if (messages.length === 0) {
      const initialMessage: Message = {
        id: "1",
        role: "assistant",
        content:
          "Hello! I'm your AI mental health assistant. I'm here to help you understand your current mental health status. Let's start with a quick assessment. How have you been feeling lately? Please describe any symptoms or concerns you've been experiencing.",
        timestamp: new Date(),
      }
      setMessages([initialMessage])
    }
  }, [])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          userMessage: input,
          assessmentData,
        }),
      })

      if (!response.ok) throw new Error("Failed to get response")

      const data = await response.json()

      if (data.extractedData) {
        setAssessmentData((prev) => ({
          ...prev,
          ...data.extractedData,
        }))
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.message,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])

      // Check if assessment is complete
      if (data.assessmentComplete) {
        setAssessmentComplete(true)
        // Generate report after assessment is complete
        await generateReport([...messages, userMessage, assistantMessage])
      }
    } catch (error) {
      console.error("Error:", error)
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        role: "assistant",
        content: "I apologize, but I encountered an error. Please try again.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const generateReport = async (finalMessages: Message[]) => {
    try {
      const response = await fetch("/api/generate-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          conversationHistory: finalMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          assessmentData,
        }),
      })

      if (!response.ok) throw new Error("Failed to generate report")

      const data = await response.json()

      // Store report in session storage for the report page
      if (data.success) {
        sessionStorage.setItem("assessmentReport", JSON.stringify(data.report))
      }
    } catch (error) {
      console.error("Error generating report:", error)
    }
  }

  const handleViewReport = () => {
    router.push("/report")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <ArrowLeft className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Back</span>
            </Link>
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              <h1 className="text-lg font-semibold text-foreground">Mental Health Assessment</h1>
            </div>
            <div className="w-16"></div>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          {/* Messages */}
          <Card className="border-border bg-card flex-1 min-h-[500px] max-h-[600px] overflow-y-auto p-6 flex flex-col gap-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.role === "assistant" && (
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Brain className="h-4 w-4 text-primary" />
                  </div>
                )}
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-none"
                      : "bg-muted text-foreground rounded-bl-none"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Loader2 className="h-4 w-4 text-primary animate-spin" />
                </div>
                <div className="bg-muted text-foreground px-4 py-3 rounded-lg rounded-bl-none">
                  <p className="text-sm">Analyzing your response...</p>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </Card>

          {/* Assessment Complete Message */}
          {assessmentComplete && (
            <Card className="border-border bg-primary/10 p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                  <Brain className="h-6 w-6 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-2">Assessment Complete!</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Your mental health assessment has been completed. Your personalized report and recommendations are
                    ready.
                  </p>
                  <Button onClick={handleViewReport} size="sm" className="bg-primary hover:bg-primary/90">
                    View Your Report
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Input Form */}
          {!assessmentComplete && (
            <form onSubmit={handleSendMessage} className="flex gap-3">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your response..."
                disabled={isLoading}
                className="flex-1 bg-card border-border text-foreground placeholder:text-muted-foreground"
              />
              <Button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </Button>
            </form>
          )}
        </div>
      </main>
    </div>
  )
}
