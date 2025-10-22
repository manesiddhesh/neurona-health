"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Brain, ArrowLeft, Download, AlertCircle, CheckCircle2 } from "lucide-react"

interface AssessmentReport {
  wellnessScore: number
  keyFindings: string[]
  areasOfConcern: string[]
  recommendations: string[]
  summary: string
  assessmentData: {
    stressLevel: string
    sleepQuality: string
    socialSupport: string
    suicidalRisk: boolean
  }
  generatedAt: string
}

export default function ReportPage() {
  const [report, setReport] = useState<AssessmentReport | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load report from session storage
    const storedReport = sessionStorage.getItem("assessmentReport")
    if (storedReport) {
      try {
        setReport(JSON.parse(storedReport))
      } catch (error) {
        console.error("Failed to parse report:", error)
      }
    }
    setIsLoading(false)
  }, [])

  const handleDownload = () => {
    if (!report) return

    const reportText = `
NEURONA HEALTH - MENTAL HEALTH ASSESSMENT REPORT
Generated: ${new Date(report.generatedAt).toLocaleDateString()}

WELLNESS SCORE: ${report.wellnessScore}/100

SUMMARY:
${report.summary}

KEY FINDINGS:
${report.keyFindings.map((finding, i) => `${i + 1}. ${finding}`).join("\n")}

AREAS OF CONCERN:
${report.areasOfConcern.length > 0 ? report.areasOfConcern.map((concern, i) => `${i + 1}. ${concern}`).join("\n") : "None identified"}

RECOMMENDATIONS:
${report.recommendations.map((rec, i) => `${i + 1}. ${rec}`).join("\n")}

ASSESSMENT DATA:
- Stress Level: ${report.assessmentData.stressLevel}
- Sleep Quality: ${report.assessmentData.sleepQuality}
- Social Support: ${report.assessmentData.socialSupport}
- Suicidal Risk: ${report.assessmentData.suicidalRisk ? "Yes - Immediate professional help recommended" : "No"}
    `

    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(reportText))
    element.setAttribute("download", `neurona-health-report-${Date.now()}.txt`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="border-border bg-card p-8">
          <p className="text-muted-foreground">Loading your report...</p>
        </Card>
      </div>
    )
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card sticky top-0 z-50">
          <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <ArrowLeft className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Back</span>
            </Link>
          </div>
        </header>
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <Card className="border-border bg-card p-8 text-center">
            <p className="text-muted-foreground mb-4">
              No assessment report found. Please complete an assessment first.
            </p>
            <Link href="/assessment">
              <Button className="bg-primary hover:bg-primary/90">Start Assessment</Button>
            </Link>
          </Card>
        </main>
      </div>
    )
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
            <h1 className="text-lg font-semibold text-foreground">Your Assessment Report</h1>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="border-border bg-transparent" onClick={handleDownload}>
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Report Content */}
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* Summary Card */}
          <Card className="border-border bg-card p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Brain className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-foreground mb-2">Assessment Summary</h2>
                <p className="text-muted-foreground">{report.summary}</p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3 mb-6">
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Overall Wellness Score</p>
                <p className="text-3xl font-bold text-primary">{report.wellnessScore}/100</p>
              </div>
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Stress Level</p>
                <p className="text-lg font-semibold text-foreground capitalize">{report.assessmentData.stressLevel}</p>
              </div>
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Sleep Quality</p>
                <p className="text-lg font-semibold text-foreground capitalize">{report.assessmentData.sleepQuality}</p>
              </div>
            </div>

            {report.assessmentData.suicidalRisk && (
              <div className="bg-red-50 dark:bg-red-950 border-2 border-red-200 dark:border-red-800 rounded-lg p-4">
                <div className="flex gap-3">
                  <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-red-900 dark:text-red-100">Immediate Support Recommended</p>
                    <p className="text-sm text-red-800 dark:text-red-200 mt-1">
                      Your responses indicate you may be experiencing suicidal thoughts. Please reach out to a mental
                      health professional immediately or contact a crisis helpline.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </Card>

          {/* Key Findings */}
          {report.keyFindings.length > 0 && (
            <Card className="border-border bg-card p-8">
              <h3 className="text-xl font-bold text-foreground mb-4">Key Findings</h3>
              <div className="space-y-4">
                {report.keyFindings.map((finding, index) => (
                  <div key={index} className="flex gap-4">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <p className="text-muted-foreground">{finding}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Areas of Concern */}
          {report.areasOfConcern.length > 0 && (
            <Card className="border-border bg-card p-8">
              <h3 className="text-xl font-bold text-foreground mb-4">Areas of Concern</h3>
              <div className="space-y-4">
                {report.areasOfConcern.map((concern, index) => (
                  <div key={index} className="flex gap-4">
                    <AlertCircle className="h-5 w-5 text-orange-500 flex-shrink-0 mt-1" />
                    <p className="text-muted-foreground">{concern}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Recommendations */}
          {report.recommendations.length > 0 && (
            <Card className="border-border bg-card p-8">
              <h3 className="text-xl font-bold text-foreground mb-4">Personalized Recommendations</h3>
              <div className="space-y-3">
                {report.recommendations.map((rec, index) => (
                  <div key={index} className="flex gap-3 items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-semibold text-primary">
                      {index + 1}
                    </div>
                    <p className="text-muted-foreground pt-0.5">{rec}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Next Steps */}
          <Card className="border-border bg-primary/10 p-8">
            <h3 className="text-xl font-bold text-foreground mb-4">Next Steps</h3>
            <p className="text-muted-foreground mb-6">
              Based on your assessment, we recommend connecting with a qualified mental health professional who can
              provide personalized support and treatment options.
            </p>
            <Link href="/doctors">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Find a Mental Health Professional
              </Button>
            </Link>
          </Card>
        </div>
      </main>
    </div>
  )
}
