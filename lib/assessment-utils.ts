export interface AssessmentFlags {
  suicidalRisk: boolean
  psychosisRisk: boolean
  urgentFlag: boolean
  escalationNeeded: boolean
  recommendedTriage: string
}

export interface ScoringResult {
  totalScore: number
  maxScore: number
  severity: string
  flags: AssessmentFlags
  interpretation: string
}

/**
 * Calculate short screening score (0-30) and determine if deep screening is needed
 * Escalation rule: Score >= 8 triggers deep screening
 */
export function calculateShortScreeningScore(scores: number[]): ScoringResult {
  const totalScore = scores.reduce((a, b) => a + b, 0)
  const suicidalFlag = scores[9] >= 1 // Q10: Suicidal thoughts

  let severity = ""
  let recommendedTriage = ""

  if (totalScore <= 7) {
    severity = "Normal/Mild"
    recommendedTriage = "Monitor"
  } else if (totalScore <= 15) {
    severity = "Moderate"
    recommendedTriage = "Therapist"
  } else if (totalScore <= 20) {
    severity = "Moderately Severe"
    recommendedTriage = "Therapist + Psychiatrist"
  } else {
    severity = "Severe"
    recommendedTriage = "Psychiatrist"
  }

  return {
    totalScore,
    maxScore: 30,
    severity,
    flags: {
      suicidalRisk: suicidalFlag,
      psychosisRisk: false,
      urgentFlag: suicidalFlag,
      escalationNeeded: totalScore >= 8,
      recommendedTriage,
    },
    interpretation: `Short screening score of ${totalScore}/30 indicates ${severity.toLowerCase()} symptoms.`,
  }
}

/**
 * Calculate deep screening score (0-51) with special flagging rules
 * Special Rules:
 * - Suicidality check: Q4, Q8, Q9 (indices 3, 7, 8) >= 1 = URGENT
 * - Psychosis check: Q12, Q13 (indices 11, 12) >= 2 = Psychiatrist referral
 */
export function calculateDeepScreeningScore(scores: number[]): ScoringResult {
  const totalScore = scores.reduce((a, b) => a + b, 0)

  // Suicidality check (Q4, Q8, Q9 in deep screening)
  const suicidalRisk = scores[3] >= 1 || scores[7] >= 1 || scores[8] >= 1

  // Psychosis check (Q12, Q13 in deep screening)
  const psychosisRisk = scores[11] >= 2 || scores[12] >= 2

  let severity = ""
  let recommendedTriage = ""

  if (totalScore <= 10) {
    severity = "Normal/Mild"
    recommendedTriage = "Monitor"
  } else if (totalScore <= 20) {
    severity = "Moderate"
    recommendedTriage = "Therapist"
  } else if (totalScore <= 35) {
    severity = "Moderate-Severe"
    recommendedTriage = "Therapist + Psychiatrist"
  } else {
    severity = "Severe/Crisis"
    recommendedTriage = "Psychiatrist + Crisis Intervention"
  }

  // Override triage if psychosis detected
  if (psychosisRisk) {
    recommendedTriage = "Psychiatrist (Psychosis symptoms detected)"
  }

  return {
    totalScore,
    maxScore: 51,
    severity,
    flags: {
      suicidalRisk,
      psychosisRisk,
      urgentFlag: suicidalRisk || psychosisRisk,
      escalationNeeded: true,
      recommendedTriage,
    },
    interpretation: `Deep screening score of ${totalScore}/51 indicates ${severity.toLowerCase()} symptoms.${
      suicidalRisk ? " URGENT: Suicidal risk detected." : ""
    }${psychosisRisk ? " Psychosis symptoms detected." : ""}`,
  }
}

/**
 * Determine if deep screening should be triggered based on short screening score
 */
export function shouldTriggerDeepScreening(shortScreeningScore: number): boolean {
  return shortScreeningScore >= 8
}

/**
 * Generate triage recommendation based on assessment data
 */
export function generateTriageRecommendation(hasDeepScreening: boolean, score: number, flags: AssessmentFlags): string {
  if (flags.suicidalRisk) {
    return "URGENT: Psychiatrist + Crisis Intervention Required"
  }

  if (flags.psychosisRisk) {
    return "Psychiatrist Referral (Psychosis symptoms detected)"
  }

  return flags.recommendedTriage
}

/**
 * Get crisis resources based on risk level
 */
export function getCrisisResources(flags: AssessmentFlags): string[] {
  if (flags.urgentFlag) {
    return [
      "National Suicide Prevention Lifeline: 988 (US)",
      "Crisis Text Line: Text HOME to 741741",
      "International Association for Suicide Prevention: https://www.iasp.info/resources/Crisis_Centres/",
      "Emergency Services: 911 (US)",
    ]
  }

  return [
    "SAMHSA National Helpline: 1-800-662-4357",
    "Crisis Text Line: Text HOME to 741741",
    "International Association for Suicide Prevention: https://www.iasp.info/resources/Crisis_Centres/",
  ]
}
