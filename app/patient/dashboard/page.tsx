"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Brain,
  LogOut,
  Calendar,
  FileText,
  MessageSquare,
  TrendingUp,
  Clock,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"

interface Booking {
  id: string
  doctorName: string
  specialty: string
  date: string
  time: string
  status: "confirmed" | "completed" | "cancelled"
  meetingLink?: string
}

interface Assessment {
  id: string
  date: string
  wellnessScore: number
  severity: string
  status: "completed" | "in-progress"
}

export default function PatientDashboard() {
  const router = useRouter()
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: "1",
      doctorName: "Dr. Sarah Johnson",
      specialty: "Clinical Psychologist",
      date: "2025-01-25",
      time: "10:00",
      status: "confirmed",
      meetingLink: "https://meet.neurona-health.com/abc123",
    },
    {
      id: "2",
      doctorName: "Dr. Michael Chen",
      specialty: "Psychiatrist",
      date: "2025-02-01",
      time: "14:00",
      status: "confirmed",
    },
  ])

  const [assessments, setAssessments] = useState<Assessment[]>([
    {
      id: "1",
      date: "2025-01-15",
      wellnessScore: 72,
      severity: "Moderate",
      status: "completed",
    },
    {
      id: "2",
      date: "2025-01-08",
      wellnessScore: 68,
      severity: "Moderate",
      status: "completed",
    },
  ])

  const upcomingBookings = bookings.filter((b) => b.status === "confirmed")
  const completedBookings = bookings.filter((b) => b.status === "completed")
  const averageScore =
    assessments.length > 0 ? Math.round(assessments.reduce((a, b) => a + b.wellnessScore, 0) / assessments.length) : 0

  const handleLogout = () => {
    router.push("/")
  }

  const handleStartAssessment = () => {
    router.push("/assessment")
  }

  const handleViewReport = (assessmentId: string) => {
    router.push("/report")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Brain className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">Neurona Health</h1>
            </Link>
            <Button variant="outline" size="sm" onClick={handleLogout} className="border-border bg-transparent">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Welcome back!</h2>
          <p className="text-muted-foreground">Here's your mental health dashboard and upcoming appointments</p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-4 mb-8">
          <Card className="border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Wellness Score</p>
                <p className="text-3xl font-bold text-primary">{averageScore}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary/20" />
            </div>
          </Card>

          <Card className="border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Assessments</p>
                <p className="text-3xl font-bold text-primary">{assessments.length}</p>
              </div>
              <FileText className="h-8 w-8 text-primary/20" />
            </div>
          </Card>

          <Card className="border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Appointments</p>
                <p className="text-3xl font-bold text-primary">{upcomingBookings.length}</p>
              </div>
              <Calendar className="h-8 w-8 text-primary/20" />
            </div>
          </Card>

          <Card className="border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Sessions Completed</p>
                <p className="text-3xl font-bold text-primary">{completedBookings.length}</p>
              </div>
              <CheckCircle2 className="h-8 w-8 text-primary/20" />
            </div>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <Card className="border-border bg-primary/5 p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
              <div className="grid gap-3 md:grid-cols-2">
                <Button
                  onClick={handleStartAssessment}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground justify-start"
                >
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Start New Assessment
                </Button>
                <Link href="/doctors">
                  <Button variant="outline" className="w-full border-border bg-transparent justify-start">
                    <Calendar className="mr-2 h-4 w-4" />
                    Book Appointment
                  </Button>
                </Link>
              </div>
            </Card>

            {/* Upcoming Appointments */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-foreground">Upcoming Appointments</h3>
                <Link href="/doctors">
                  <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>

              {upcomingBookings.length > 0 ? (
                <div className="space-y-3">
                  {upcomingBookings.map((booking) => (
                    <Card key={booking.id} className="border-border bg-card p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground">{booking.doctorName}</h4>
                          <p className="text-sm text-muted-foreground mb-3">{booking.specialty}</p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(booking.date).toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {booking.time}
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                            {booking.status}
                          </span>
                          {booking.meetingLink && (
                            <a href={booking.meetingLink} target="_blank" rel="noopener noreferrer">
                              <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                                Join Call
                              </Button>
                            </a>
                          )}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="border-border bg-card p-8 text-center">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground mb-4">No upcoming appointments</p>
                  <Link href="/doctors">
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      Book Your First Appointment
                    </Button>
                  </Link>
                </Card>
              )}
            </div>

            {/* Recent Assessments */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-foreground">Recent Assessments</h3>
                <Link href="/report">
                  <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>

              {assessments.length > 0 ? (
                <div className="space-y-3">
                  {assessments.slice(0, 3).map((assessment) => (
                    <Card key={assessment.id} className="border-border bg-card p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">
                            {new Date(assessment.date).toLocaleDateString()}
                          </p>
                          <div className="flex items-center gap-4">
                            <div>
                              <p className="text-2xl font-bold text-primary">{assessment.wellnessScore}</p>
                              <p className="text-xs text-muted-foreground">Wellness Score</p>
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{assessment.severity}</p>
                              <p className="text-xs text-muted-foreground">Severity Level</p>
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewReport(assessment.id)}
                          className="border-border bg-transparent"
                        >
                          View Report
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="border-border bg-card p-8 text-center">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground mb-4">No assessments yet</p>
                  <Button
                    onClick={handleStartAssessment}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    Start Your First Assessment
                  </Button>
                </Card>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Health Tips */}
            <Card className="border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Mental Health Tips</h3>
              <div className="space-y-4">
                <div className="p-4 bg-primary/5 rounded-lg">
                  <p className="text-sm font-medium text-foreground mb-1">Sleep Well</p>
                  <p className="text-xs text-muted-foreground">Aim for 7-9 hours of quality sleep each night</p>
                </div>
                <div className="p-4 bg-primary/5 rounded-lg">
                  <p className="text-sm font-medium text-foreground mb-1">Stay Active</p>
                  <p className="text-xs text-muted-foreground">Regular exercise improves mood and reduces stress</p>
                </div>
                <div className="p-4 bg-primary/5 rounded-lg">
                  <p className="text-sm font-medium text-foreground mb-1">Connect</p>
                  <p className="text-xs text-muted-foreground">Maintain relationships with friends and family</p>
                </div>
              </div>
            </Card>

            {/* Resources */}
            <Card className="border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Resources</h3>
              <div className="space-y-2">
                <Link href="#" className="block p-3 rounded-lg hover:bg-muted transition-colors">
                  <p className="text-sm font-medium text-primary">Crisis Helpline</p>
                  <p className="text-xs text-muted-foreground">1-800-273-8255</p>
                </Link>
                <Link href="#" className="block p-3 rounded-lg hover:bg-muted transition-colors">
                  <p className="text-sm font-medium text-primary">Meditation Guide</p>
                  <p className="text-xs text-muted-foreground">Learn mindfulness techniques</p>
                </Link>
                <Link href="#" className="block p-3 rounded-lg hover:bg-muted transition-colors">
                  <p className="text-sm font-medium text-primary">Support Groups</p>
                  <p className="text-xs text-muted-foreground">Connect with others</p>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
