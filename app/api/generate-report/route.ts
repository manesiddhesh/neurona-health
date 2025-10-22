import { generateText } from "ai"

interface ReportRequest {
  conversationHistory: Array<{ role: string; content: string }>
  assessmentData: {
    symptoms: string[]
    stressLevel: string
    sleepQuality: string
    socialSupport: string
    suicidalRisk: boolean
  }
}

export async function POST(request: Request) {
  try {
    const { conversationHistory, assessmentData } = (await request.json()) as ReportRequest

    const reportPrompt = `Based on the following mental health assessment conversation, generate a comprehensive mental health report.

Conversation:
${conversationHistory.map((m) => `${m.role}: ${m.content}`).join("\n")}

Assessment Data:
- Stress Level: ${assessmentData.stressLevel}
- Sleep Quality: ${assessmentData.sleepQuality}
- Social Support: ${assessmentData.socialSupport}
- Suicidal Risk: ${assessmentData.suicidalRisk}

Please provide:
1. A wellness score (0-100)
2. Key findings (2-3 main observations)
3. Areas of concern (if any)
4. Personalized recommendations (3-4 specific actions)
5. Overall assessment summary

Format the response as JSON with these exact keys: wellnessScore, keyFindings, areasOfConcern, recommendations, summary`

    const { text } = await generateText({
      model: "openai/gpt-4-mini",
      prompt: reportPrompt,
      temperature: 0.7,
      maxTokens: 1000,
    })

    // Parse the JSON response
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    const reportData = jsonMatch ? JSON.parse(jsonMatch[0]) : null

    if (!reportData) {
      throw new Error("Failed to parse report data")
    }

    return Response.json({
      success: true,
      report: {
        wellnessScore: reportData.wellnessScore || 70,
        keyFindings: reportData.keyFindings || [],
        areasOfConcern: reportData.areasOfConcern || [],
        recommendations: reportData.recommendations || [],
        summary: reportData.summary || "Assessment completed",
        assessmentData,
        generatedAt: new Date().toISOString(),
      },
    })
  } catch (error) {
    console.error("Report generation error:", error)
    return Response.json({ error: "Failed to generate report" }, { status: 500 })
  }
}
