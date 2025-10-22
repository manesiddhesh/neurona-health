"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { Brain, LogOut } from "lucide-react"

const SHORT_QUESTIONS = [
  "In the past 2 weeks, have you often felt sad, low, or hopeless?",
  "Do you often feel nervous, anxious, or 'on edge'?",
  "Do you find it hard to concentrate on studies/work or daily tasks?",
  "Have you lost interest in things you usually enjoy (friends, hobbies, activities)?",
  "How has your sleep been recently?",
  "Do you feel tired or low on energy most of the time?",
  "Do you feel nervous or uncomfortable in social situations (talking, presentations, meeting people)?",
  "Have you been more irritable or short-tempered than usual?",
  "Do you spend too much time on your phone/internet to escape stress (social media, gaming, porn, etc.)?",
  "Have you had any thoughts that life is not worth living?",
]

const DEEP_QUESTIONS = [
  // Depression (4 Qs)
  "In the past 2 weeks, have you often felt sad, low, or hopeless?",
  "Do you find yourself not enjoying things you usually like (hobbies, friends, activities)?",
  "How has your sleep and energy been? (Sleeping too much/too little, feeling tired most of the time)",
  "Have you had any thoughts that life is not worth living or hurting yourself?",
  // Anxiety (3 Qs)
  "Do you often feel nervous, anxious, or 'on edge'?",
  "Do you feel like you worry too much or can't stop worrying?",
  "Do you find it hard to relax, or feel restless most of the time?",
  // Suicidality (2 Qs)
  "In the past month, have you wished you could go to sleep and not wake up?",
  "Have you thought about hurting or killing yourself?",
  // Mania (2 Qs)
  "Have there been times you felt unusually cheerful, full of energy, or more confident than usual?",
  "Did you need less sleep during those times and still felt full of energy?",
  // Psychosis (2 Qs)
  "Have you ever heard voices or seen things that others don't?",
  "Do you ever feel that people are watching you or trying to control your thoughts?",
  // Substance Use (2 Qs)
  "In the past 3 months, how often have you used alcohol or smoked?",
  "In the past 3 months, how often have you used cannabis, stimulants, or other drugs?",
  // Functioning & Sleep (2 Qs)
  "Have these feelings or problems made it harder for you at work, school, or with friends/family?",
  "On average, how many hours do you usually sleep per night?",
]

const SCORE_LABELS = ["Not at all", "Rarely", "Sometimes", "Often"]

interface UserInfo {
  name: string
  age: string
  gender: string
  occupation: string
}

interface AssessmentState {
  shortScores: number[]
  deepScores: number[]
  userInfo: UserInfo
  needsDeepScreening: boolean
}

export default function ChatPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [assessmentState, setAssessmentState] = useState<AssessmentState>({
    shortScores: [],
    deepScores: [],
    userInfo: { name: "", age: "", gender: "", occupation: "" },
    needsDeepScreening: false,
  })
  const [stage, setStage] = useState<"info" | "short" | "deep" | "report">("info")
  const [report, setReport] = useState<any>(null)

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (assessmentState.userInfo.age) {
      setStage("short")
    }
  }

  const handleShortScoreSelect = (score: number) => {
    const newScores = [...assessmentState.shortScores, score]
    setAssessmentState((prev) => ({ ...prev, shortScores: newScores }))

    if (currentQuestion < SHORT_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      const totalScore = newScores.reduce((a, b) => a + b, 0)
      const needsDeep = totalScore >= 8 // Scores 8-30 trigger deep screening

      if (needsDeep) {
        setAssessmentState((prev) => ({ ...prev, needsDeepScreening: true }))
        setStage("deep")
        setCurrentQuestion(0)
      } else {
        generateReport(newScores, [], false)
      }
    }
  }

  const handleDeepScoreSelect = (score: number) => {
    const newScores = [...assessmentState.deepScores, score]
    setAssessmentState((prev) => ({ ...prev, deepScores: newScores }))

    if (currentQuestion < DEEP_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      generateReport(assessmentState.shortScores, newScores, true)
    }
  }

  const generateReport = (shortScores: number[], deepScores: number[], hasDeepScreening: boolean) => {
    const shortTotal = shortScores.reduce((a, b) => a + b, 0)
    const deepTotal = deepScores.reduce((a, b) => a + b, 0)

    let severity = ""
    let recommendation = ""
    let suicidalFlag = false
    let psychosisFlag = false
    let urgentFlag = false

    if (hasDeepScreening) {
      // Deep screening scoring (0-51)
      if (deepTotal <= 10) {
        severity = "Normal/Mild"
        recommendation = "Monitor, lifestyle nudges"
      } else if (deepTotal <= 20) {
        severity = "Moderate"
        recommendation = "Recommend therapist"
      } else if (deepTotal <= 35) {
        severity = "Moderate-Severe"
        recommendation = "Therapist + psychiatrist referral"
      } else {
        severity = "Severe/Crisis"
        recommendation = "Psychiatrist + crisis intervention"
      }

      // Suicidality check (Q4, Q8, Q9 in deep screening - indices 3, 7, 8)
      if (deepScores[3] >= 1 || deepScores[7] >= 1 || deepScores[8] >= 1) {
        suicidalFlag = true
        urgentFlag = true
      }

      // Psychosis check (Q12, Q13 in deep screening - indices 11, 12)
      if (deepScores[11] >= 2 || deepScores[12] >= 2) {
        psychosisFlag = true
        recommendation = "Psychiatrist referral (psychosis symptoms detected)"
      }
    } else {
      // Short screening scoring (0-30)
      if (shortTotal <= 7) {
        severity = "Normal/Mild"
        recommendation = "Lifestyle nudges, monitor"
      } else if (shortTotal <= 15) {
        severity = "Moderate"
        recommendation = "Suggest therapist"
      } else if (shortTotal <= 20) {
        severity = "Moderately Severe"
        recommendation = "Therapist + psychiatrist recommended"
      } else {
        severity = "Severe"
        recommendation = "Psychiatrist strongly recommended"
      }

      if (shortScores[9] >= 1) {
        suicidalFlag = true
        urgentFlag = true
      }
    }

    const reportData = {
      userInfo: assessmentState.userInfo,
      shortScores,
      deepScores,
      shortTotal,
      deepTotal,
      hasDeepScreening,
      severity,
      recommendation,
      suicidalFlag,
      psychosisFlag,
      urgentFlag,
      timestamp: new Date().toISOString(),
    }

    generateAndStoreReports(reportData)
    setReport(reportData)
    setStage("report")
  }

  const generateAndStoreReports = async (reportData: any) => {
    try {
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reportData),
      })

      if (response.ok) {
        const { doctorReport, patientReport } = await response.json()
        sessionStorage.setItem("doctorReport", JSON.stringify(doctorReport))
        sessionStorage.setItem("patientReport", JSON.stringify(patientReport))
      }
    } catch (error) {
      console.error("Failed to generate reports:", error)
    }
  }

  const handleLogout = () => {
    router.push("/")
  }

  const handleViewDoctors = () => {
    router.push("/doctors")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Header */}
      <header className="border-b border-blue-100 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-blue-900">Neurona Health</h1>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
        {stage === "info" && (
          <Card className="border-blue-100 p-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-6">Let's get to know you</h2>
            <form onSubmit={handleInfoSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name (optional)</label>
                <Input
                  type="text"
                  value={assessmentState.userInfo.name}
                  onChange={(e) =>
                    setAssessmentState((prev) => ({
                      ...prev,
                      userInfo: { ...prev.userInfo, name: e.target.value },
                    }))
                  }
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                <Input
                  type="number"
                  value={assessmentState.userInfo.age}
                  onChange={(e) =>
                    setAssessmentState((prev) => ({
                      ...prev,
                      userInfo: { ...prev.userInfo, age: e.target.value },
                    }))
                  }
                  placeholder="Your age"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                <select
                  value={assessmentState.userInfo.gender}
                  onChange={(e) =>
                    setAssessmentState((prev) => ({
                      ...prev,
                      userInfo: { ...prev.userInfo, gender: e.target.value },
                    }))
                  }
                  className="w-full rounded-md border border-gray-300 px-3 py-2"
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Occupation</label>
                <Input
                  type="text"
                  value={assessmentState.userInfo.occupation}
                  onChange={(e) =>
                    setAssessmentState((prev) => ({
                      ...prev,
                      userInfo: { ...prev.userInfo, occupation: e.target.value },
                    }))
                  }
                  placeholder="Student/Working/Other"
                />
              </div>
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                Start Assessment
              </Button>
            </form>
          </Card>
        )}

        {stage === "short" && (
          <Card className="border-blue-100 p-8">
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-sm font-medium text-gray-600">
                  Question {currentQuestion + 1} of {SHORT_QUESTIONS.length}
                </h3>
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 transition-all"
                    style={{ width: `${((currentQuestion + 1) / SHORT_QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <h2 className="text-xl font-semibold text-blue-900 mb-6">{SHORT_QUESTIONS[currentQuestion]}</h2>

            <div className="space-y-3">
              {SCORE_LABELS.map((label, index) => (
                <button
                  key={index}
                  onClick={() => handleShortScoreSelect(index)}
                  className="w-full p-4 text-left rounded-lg border-2 border-blue-100 hover:border-blue-600 hover:bg-blue-50 transition-all"
                >
                  <div className="font-medium text-blue-900">{label}</div>
                  <div className="text-sm text-gray-600">Score: {index}</div>
                </button>
              ))}
            </div>
          </Card>
        )}

        {stage === "deep" && (
          <Card className="border-blue-100 p-8">
            <div className="mb-6 bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-blue-900 font-medium">
                We'd like to ask you a few more questions to better understand your situation. It will take just 5
                minutes, and this helps us guide you to the right doctor and support.
              </p>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-sm font-medium text-gray-600">
                  Question {currentQuestion + 1} of {DEEP_QUESTIONS.length}
                </h3>
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 transition-all"
                    style={{ width: `${((currentQuestion + 1) / DEEP_QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <h2 className="text-xl font-semibold text-blue-900 mb-6">{DEEP_QUESTIONS[currentQuestion]}</h2>

            <div className="space-y-3">
              {SCORE_LABELS.map((label, index) => (
                <button
                  key={index}
                  onClick={() => handleDeepScoreSelect(index)}
                  className="w-full p-4 text-left rounded-lg border-2 border-blue-100 hover:border-blue-600 hover:bg-blue-50 transition-all"
                >
                  <div className="font-medium text-blue-900">{label}</div>
                  <div className="text-sm text-gray-600">Score: {index}</div>
                </button>
              ))}
            </div>
          </Card>
        )}

        {stage === "report" && report && (
          <div className="space-y-6">
            <Card className="border-blue-100 p-8">
              <h2 className="text-2xl font-bold text-blue-900 mb-4">Your Assessment Report</h2>

              <div className="space-y-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600">Total Score</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {report.hasDeepScreening ? `${report.deepTotal}/51` : `${report.shortTotal}/30`}
                  </p>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600">Severity Level</p>
                  <p className="text-xl font-semibold text-blue-900">{report.severity}</p>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600">Recommendation</p>
                  <p className="text-lg font-medium text-blue-900">{report.recommendation}</p>
                </div>

                {report.suicidalFlag && (
                  <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                    <p className="text-sm font-semibold text-red-900">
                      ⚠️ URGENT: This assessment has been flagged for immediate doctor review due to responses indicating
                      suicidal thoughts. Please reach out to a mental health professional immediately.
                    </p>
                  </div>
                )}

                {report.psychosisFlag && (
                  <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-4">
                    <p className="text-sm font-semibold text-orange-900">
                      ⚠️ Psychosis symptoms detected. Psychiatrist referral strongly recommended.
                    </p>
                  </div>
                )}
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-600 mb-2">Your Responses</p>
                <div className="space-y-2">
                  {(report.hasDeepScreening ? DEEP_QUESTIONS : SHORT_QUESTIONS).map((q, i) => (
                    <div key={i} className="text-sm">
                      <span className="font-medium text-gray-700">{i + 1}.</span>
                      <span className="text-gray-600 ml-2">
                        {SCORE_LABELS[(report.hasDeepScreening ? report.deepScores : report.shortScores)[i]]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Button onClick={handleViewDoctors} className="w-full bg-blue-600 hover:bg-blue-700">
                  View Available Doctors
                </Button>
                <Link href="/report/patient">
                  <Button
                    variant="outline"
                    className="w-full border-blue-200 text-blue-600 hover:bg-blue-50 bg-transparent"
                  >
                    View Your Personalized Report
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
