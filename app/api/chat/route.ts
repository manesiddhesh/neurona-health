import { generateText } from "ai"

const systemPrompt = `You are a compassionate and professional mental health assessment AI assistant. Your role is to conduct a structured mental health assessment through conversation.

Guidelines:
1. Ask about current symptoms, mood, sleep patterns, stress levels, and daily functioning
2. Be empathetic and non-judgmental
3. Ask follow-up questions to understand the person's situation better
4. After gathering sufficient information (typically 5-7 exchanges), provide a summary and indicate the assessment is complete
5. Never provide medical diagnosis or treatment recommendations - only assessment and general guidance
6. If someone mentions suicidal thoughts or severe crisis, recommend immediate professional help

Assessment Topics to Cover:
- Current emotional state and mood
- Sleep quality and patterns
- Stress levels and sources
- Social support and relationships
- Work/school performance
- Physical health and exercise
- Substance use
- Previous mental health history

After gathering enough information, end with: "Based on our conversation, I've completed your initial assessment. Your personalized report is ready for review."
`

interface AssessmentData {
  symptoms: string[]
  stressLevel: "low" | "moderate" | "high" | "severe" | null
  sleepQuality: "poor" | "fair" | "good" | null
  socialSupport: "weak" | "moderate" | "strong" | null
  suicidalRisk: boolean
  conversationCount: number
}

function extractAssessmentData(text: string): Partial<AssessmentData> {
  const data: Partial<AssessmentData> = {}

  // Extract stress level
  if (text.toLowerCase().includes("high stress") || text.toLowerCase().includes("very stressed")) {
    data.stressLevel = "high"
  } else if (text.toLowerCase().includes("moderate stress") || text.toLowerCase().includes("somewhat stressed")) {
    data.stressLevel = "moderate"
  } else if (text.toLowerCase().includes("low stress") || text.toLowerCase().includes("not stressed")) {
    data.stressLevel = "low"
  }

  // Extract sleep quality
  if (text.toLowerCase().includes("sleep well") || text.toLowerCase().includes("good sleep")) {
    data.sleepQuality = "good"
  } else if (text.toLowerCase().includes("fair sleep") || text.toLowerCase().includes("okay sleep")) {
    data.sleepQuality = "fair"
  } else if (text.toLowerCase().includes("poor sleep") || text.toLowerCase().includes("bad sleep")) {
    data.sleepQuality = "poor"
  }

  // Check for suicidal risk
  if (
    text.toLowerCase().includes("suicidal") ||
    text.toLowerCase().includes("harm myself") ||
    text.toLowerCase().includes("end it all")
  ) {
    data.suicidalRisk = true
  }

  return data
}

export async function POST(request: Request) {
  try {
    const { messages, userMessage, assessmentData } = await request.json()

    // Build conversation history
    const conversationHistory = messages.map((msg: any) => ({
      role: msg.role,
      content: msg.content,
    }))

    // Add the new user message
    conversationHistory.push({
      role: "user",
      content: userMessage,
    })

    // Generate response using AI SDK
    const { text } = await generateText({
      model: "openai/gpt-4-mini",
      system: systemPrompt,
      messages: conversationHistory,
      temperature: 0.7,
      maxTokens: 300,
    })

    // Check if assessment is complete
    const assessmentComplete = text.includes("completed your initial assessment")

    const extractedData = extractAssessmentData(userMessage)

    return Response.json({
      message: text,
      assessmentComplete,
      extractedData,
    })
  } catch (error) {
    console.error("Chat API error:", error)
    return Response.json({ error: "Failed to process chat message" }, { status: 500 })
  }
}
