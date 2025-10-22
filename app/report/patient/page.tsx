"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Brain, ArrowLeft, Lightbulb } from "lucide-react"

interface PatientReport {
  message: string
  tips: string[]
  nextSteps: string
  generatedAt: string
}

export default function PatientReportPage() {
  const [report, setReport] = useState<PatientReport | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedReport = sessionStorage.getItem("patientReport")
    if (storedReport) {
      try {
        setReport(JSON.parse(storedReport))
      } catch (error) {
        console.error("Failed to parse report:", error)
      }
    }
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 flex items-center justify-center">
        <Card className="border-blue-100 bg-white p-8">
          <p className="text-gray-600">Loading your personalized report...</p>
        </Card>
      </div>
    )
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
        <header className="border-b border-blue-100 bg-white sticky top-0 z-50">
          <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <ArrowLeft className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium text-blue-600">Back</span>
            </Link>
          </div>
        </header>
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <Card className="border-blue-100 bg-white p-8 text-center">
            <p className="text-gray-600 mb-4">No assessment report found. Please complete an assessment first.</p>
            <Link href="/chat">
              <Button className="bg-blue-600 hover:bg-blue-700">Start Assessment</Button>
            </Link>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      <header className="border-b border-blue-100 bg-white sticky top-0 z-50">
        <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <ArrowLeft className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium text-blue-600">Back</span>
            </Link>
            <div className="flex items-center gap-2">
              <Brain className="h-6 w-6 text-blue-600" />
              <h1 className="text-lg font-semibold text-blue-900">Your Assessment Results</h1>
            </div>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* Main Message */}
          <Card className="border-blue-100 bg-gradient-to-br from-blue-50 to-white p-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-blue-600 flex items-center justify-center">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-blue-900 mb-3">Your Results</h2>
                <p className="text-lg text-gray-700 leading-relaxed">{report.message}</p>
              </div>
            </div>
          </Card>

          {/* Wellness Tips */}
          <Card className="border-blue-100 bg-white p-8">
            <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-blue-600" />
              Wellness Tips for You
            </h3>
            <div className="space-y-4">
              {report.tips.map((tip, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                    <span className="text-sm font-semibold text-blue-600">{i + 1}</span>
                  </div>
                  <p className="text-gray-700 pt-1">{tip}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Next Steps */}
          <Card className="border-blue-100 bg-blue-50 p-8">
            <h3 className="text-xl font-bold text-blue-900 mb-4">Next Steps</h3>
            <p className="text-gray-700 mb-6">{report.nextSteps}</p>
            <Link href="/doctors">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Find a Mental Health Professional
              </Button>
            </Link>
          </Card>

          {/* Support Resources */}
          <Card className="border-blue-100 bg-white p-8">
            <h3 className="text-xl font-bold text-blue-900 mb-4">Support Resources</h3>
            <div className="space-y-3 text-sm text-gray-700">
              <p>If you're in crisis or having thoughts of self-harm, please reach out immediately:</p>
              <ul className="space-y-2 ml-4">
                <li>National Suicide Prevention Lifeline: 988 (US)</li>
                <li>Crisis Text Line: Text HOME to 741741</li>
                <li>
                  International Association for Suicide Prevention: https://www.iasp.info/resources/Crisis_Centres/
                </li>
              </ul>
            </div>
          </Card>

          <div className="text-center text-sm text-gray-600 py-4">
            <p>
              Remember: This assessment is a screening tool, not a diagnosis. Please consult with a healthcare
              professional for proper evaluation and treatment.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
