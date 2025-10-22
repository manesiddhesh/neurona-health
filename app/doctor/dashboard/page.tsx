"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Brain, LogOut, AlertCircle, Calendar, FileText, Users, Clock, ArrowRight } from "lucide-react"

interface PatientReport {
  id: string
  patientName: string
  totalScore: number
  severity: string
  recommendation: string
  suicidalFlag: boolean
  timestamp: string
}

interface Appointment {
  id: string
  patientName: string
  date: string
  time: string
  status: "confirmed" | "completed" | "cancelled"
}

export default function DoctorDashboard() {
  const router = useRouter()
  const [selectedReport, setSelectedReport] = useState<PatientReport | null>(null)

  const [reports] = useState<PatientReport[]>([
    {
      id: "1",
      patientName: "John Doe",
      totalScore: 18,
      severity: "Moderately Severe",
      recommendation: "Therapist + psychiatrist recommended",
      suicidalFlag: false,
      timestamp: "2025-01-15T10:30:00",
    },
    {
      id: "2",
      patientName: "Jane Smith",
      totalScore: 25,
      severity: "Severe",
      recommendation: "Psychiatrist strongly recommended",
      suicidalFlag: true,
      timestamp: "2025-01-14T14:20:00",
    },
    {
      id: "3",
      patientName: "Bob Johnson",
      totalScore: 12,
      severity: "Moderate",
      recommendation: "Suggest therapist",
      suicidalFlag: false,
      timestamp: "2025-01-13T09:15:00",
    },
  ])

  const [appointments] = useState<Appointment[]>([
    {
      id: "1",
      patientName: "Alice Brown",
      date: "2025-01-20",
      time: "10:00",
      status: "confirmed",
    },
    {
      id: "2",
      patientName: "Charlie Davis",
      date: "2025-01-21",
      time: "14:00",
      status: "confirmed",
    },
    {
      id: "3",
      patientName: "Diana Evans",
      date: "2025-01-22",
      time: "11:00",
      status: "confirmed",
    },
  ])

  const flaggedReports = reports.filter((r) => r.suicidalFlag)
  const upcomingAppointments = appointments.filter((a) => a.status === "confirmed")

  const handleLogout = () => {
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Brain className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">Neurona Health - Doctor Portal</h1>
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
          <h2 className="text-3xl font-bold text-foreground mb-2">Welcome back, Doctor!</h2>
          <p className="text-muted-foreground">Manage your patients, appointments, and assessments</p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-4 mb-8">
          <Card className="border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Reports</p>
                <p className="text-3xl font-bold text-primary">{reports.length}</p>
              </div>
              <FileText className="h-8 w-8 text-primary/20" />
            </div>
          </Card>

          <Card className="border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Flagged Reports</p>
                <p className="text-3xl font-bold text-red-500">{flaggedReports.length}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-red-500/20" />
            </div>
          </Card>

          <Card className="border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Appointments</p>
                <p className="text-3xl font-bold text-primary">{upcomingAppointments.length}</p>
              </div>
              <Calendar className="h-8 w-8 text-primary/20" />
            </div>
          </Card>

          <Card className="border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Patients</p>
                <p className="text-3xl font-bold text-primary">{new Set(reports.map((r) => r.patientName)).size}</p>
              </div>
              <Users className="h-8 w-8 text-primary/20" />
            </div>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Flagged Reports Alert */}
            {flaggedReports.length > 0 && (
              <Card className="border-red-200 bg-red-50 dark:bg-red-950 dark:border-red-800 p-6">
                <div className="flex items-start gap-4">
                  <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-red-900 dark:text-red-100 mb-1">Urgent: Flagged Reports</h3>
                    <p className="text-sm text-red-800 dark:text-red-200 mb-3">
                      {flaggedReports.length} patient report(s) require immediate attention due to suicidal risk
                      indicators.
                    </p>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                      Review Flagged Reports
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            {/* Patient Reports */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-foreground">Recent Patient Reports</h3>
                <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-3">
                {reports.map((report) => (
                  <Card
                    key={report.id}
                    className={`border-border bg-card p-6 cursor-pointer hover:shadow-lg transition-shadow ${
                      report.suicidalFlag ? "border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950" : ""
                    }`}
                    onClick={() => setSelectedReport(report)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground">{report.patientName}</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          {new Date(report.timestamp).toLocaleDateString()} at{" "}
                          {new Date(report.timestamp).toLocaleTimeString()}
                        </p>
                        <p className="text-sm text-muted-foreground">{report.recommendation}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">{report.totalScore}/30</p>
                        <p className="text-sm font-medium text-foreground">{report.severity}</p>
                        {report.suicidalFlag && (
                          <div className="mt-2 flex items-center gap-1 text-red-600 dark:text-red-400">
                            <AlertCircle className="h-4 w-4" />
                            <span className="text-xs font-semibold">Flagged</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Upcoming Appointments */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-foreground">Upcoming Appointments</h3>
                <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-3">
                {upcomingAppointments.map((appointment) => (
                  <Card key={appointment.id} className="border-border bg-card p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-foreground">{appointment.patientName}</h4>
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(appointment.date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {appointment.time}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 items-end">
                        <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                          {appointment.status}
                        </span>
                        <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                          Join Call
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card className="border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Performance</h3>
              <div className="space-y-4">
                <div className="p-4 bg-primary/5 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Avg. Patient Score</p>
                  <p className="text-2xl font-bold text-primary">
                    {Math.round(reports.reduce((a, b) => a + b.totalScore, 0) / reports.length)}
                  </p>
                </div>
                <div className="p-4 bg-primary/5 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Response Rate</p>
                  <p className="text-2xl font-bold text-primary">100%</p>
                </div>
                <div className="p-4 bg-primary/5 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Patient Satisfaction</p>
                  <p className="text-2xl font-bold text-primary">4.8/5</p>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full border-border bg-transparent justify-start">
                  <FileText className="mr-2 h-4 w-4" />
                  View All Reports
                </Button>
                <Button variant="outline" className="w-full border-border bg-transparent justify-start">
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule
                </Button>
                <Button variant="outline" className="w-full border-border bg-transparent justify-start">
                  <Users className="mr-2 h-4 w-4" />
                  Patient List
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>

      {/* Report Detail Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl border-border bg-card p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Patient Report</h2>
                <p className="text-muted-foreground">{selectedReport.patientName}</p>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary/5 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-1">Total Score</p>
                  <p className="text-3xl font-bold text-primary">{selectedReport.totalScore}/30</p>
                </div>
                <div className="bg-primary/5 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-1">Severity</p>
                  <p className="text-lg font-semibold text-foreground">{selectedReport.severity}</p>
                </div>
              </div>

              <div className="bg-primary/5 rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Recommendation</p>
                <p className="font-medium text-foreground">{selectedReport.recommendation}</p>
              </div>

              {selectedReport.suicidalFlag && (
                <div className="bg-red-50 dark:bg-red-950 border-2 border-red-200 dark:border-red-800 rounded-lg p-4">
                  <p className="text-sm font-semibold text-red-900 dark:text-red-100">
                    This report has been flagged due to responses indicating suicidal thoughts. Immediate follow-up is
                    recommended.
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setSelectedReport(null)}
                className="flex-1 border-border bg-transparent"
              >
                Close
              </Button>
              <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">Contact Patient</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
