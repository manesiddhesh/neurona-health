interface AssessmentData {
  userInfo: {
    name: string
    age: string
    gender: string
    occupation: string
  }
  shortScores: number[]
  deepScores: number[]
  hasDeepScreening: boolean
  shortTotal: number
  deepTotal: number
  severity: string
  suicidalFlag: boolean
  psychosisFlag: boolean
}

function generateDoctorReport(data: AssessmentData) {
  const total = data.hasDeepScreening ? data.deepTotal : data.shortTotal
  const maxScore = data.hasDeepScreening ? 51 : 30

  let interpretation = ""
  let differentials = []
  let triageLevel = ""

  if (data.hasDeepScreening) {
    if (total <= 10) {
      interpretation = "Normal/Mild symptoms. No immediate intervention needed."
      differentials = ["Adjustment disorder", "Normal stress response"]
      triageLevel = "Monitor"
    } else if (total <= 20) {
      interpretation = "Moderate symptoms suggesting depression/anxiety with functional impact."
      differentials = ["Major Depressive Disorder", "Generalized Anxiety Disorder", "Adjustment disorder"]
      triageLevel = "Therapist"
    } else if (total <= 35) {
      interpretation = "Moderate-severe symptoms. Significant functional impairment noted."
      differentials = ["Major Depressive Disorder", "Generalized Anxiety Disorder", "Panic Disorder"]
      triageLevel = "Therapist + Psychiatrist"
    } else {
      interpretation = "Severe symptoms with significant distress and functional impairment."
      differentials = ["Major Depressive Disorder with severe features", "Bipolar Disorder", "Psychotic Disorder"]
      triageLevel = "Psychiatrist + Crisis Intervention"
    }
  } else {
    if (total <= 7) {
      interpretation = "Normal/Mild symptoms. Lifestyle modifications recommended."
      differentials = ["Normal stress", "Adjustment disorder"]
      triageLevel = "Monitor"
    } else if (total <= 15) {
      interpretation = "Moderate symptoms. Therapy recommended."
      differentials = ["Depression", "Anxiety", "Adjustment disorder"]
      triageLevel = "Therapist"
    } else if (total <= 20) {
      interpretation = "Moderately severe symptoms. Combined therapy and medication may be needed."
      differentials = ["Major Depressive Disorder", "Generalized Anxiety Disorder"]
      triageLevel = "Therapist + Psychiatrist"
    } else {
      interpretation = "Severe symptoms. Urgent psychiatric evaluation needed."
      differentials = ["Major Depressive Disorder", "Bipolar Disorder", "Psychotic Disorder"]
      triageLevel = "Psychiatrist"
    }
  }

  if (data.suicidalFlag) {
    triageLevel = "URGENT: Psychiatrist + Crisis Intervention"
    interpretation += " SUICIDAL RISK DETECTED - Immediate evaluation required."
  }

  if (data.psychosisFlag) {
    triageLevel = "Psychiatrist (Psychosis symptoms detected)"
    interpretation += " Psychosis symptoms detected - Psychiatric evaluation recommended."
  }

  return {
    patientInfo: {
      name: data.userInfo.name || "Anonymous",
      age: data.userInfo.age,
      gender: data.userInfo.gender,
      occupation: data.userInfo.occupation,
    },
    assessmentType: data.hasDeepScreening ? "Deep Screening (17 Questions)" : "Short Screening (10 Questions)",
    totalScore: total,
    maxScore: maxScore,
    severity: data.severity,
    interpretation: interpretation,
    differentials: differentials,
    triageLevel: triageLevel,
    suicidalRisk: data.suicidalFlag ? "YES - URGENT" : "No",
    psychosisRisk: data.psychosisFlag ? "YES - Psychiatrist referral" : "No",
    keyQuestionsForDoctor: [
      "Duration of symptoms?",
      "Family history of mental illness?",
      "Previous episodes or treatment?",
      "Current stressors or life events?",
      "Substance use history?",
      "Functional impact on work/school/relationships?",
      ...(data.suicidalFlag ? ["Specific suicidal plan or intent?", "Access to means?", "Previous attempts?"] : []),
      ...(data.psychosisFlag ? ["Onset and progression of symptoms?", "Impact on reality testing?"] : []),
    ],
    recommendedNextSteps: [
      `Schedule ${triageLevel} consultation`,
      "Consider psychometric testing if indicated",
      "Assess for medical causes",
      "Evaluate medication options if appropriate",
      ...(data.suicidalFlag
        ? ["Conduct suicide risk assessment", "Develop safety plan", "Consider hospitalization if needed"]
        : []),
      ...(data.psychosisFlag ? ["Refer to psychiatry", "Consider antipsychotic evaluation"] : []),
    ],
    generatedAt: new Date().toISOString(),
  }
}

function generatePatientReport(data: AssessmentData) {
  const total = data.hasDeepScreening ? data.deepTotal : data.shortTotal

  let message = ""
  let tips = []

  if (data.hasDeepScreening) {
    if (total <= 10) {
      message =
        "Great news! Your assessment shows normal to mild symptoms. Keep up healthy habits and monitor your wellbeing."
      tips = [
        "Maintain regular sleep schedule (7-9 hours)",
        "Exercise 30 minutes daily",
        "Practice mindfulness or meditation",
        "Stay connected with friends and family",
      ]
    } else if (total <= 20) {
      message =
        "Your assessment shows moderate symptoms. Speaking with a therapist can help you develop coping strategies."
      tips = [
        "Practice deep breathing exercises",
        "Keep a mood journal",
        "Limit social media use",
        "Engage in activities you enjoy",
        "Book a session with a therapist",
      ]
    } else if (total <= 35) {
      message =
        "Your assessment shows moderate-severe symptoms. We recommend consulting both a therapist and psychiatrist for comprehensive support."
      tips = [
        "Reach out to a mental health professional immediately",
        "Maintain a regular sleep schedule",
        "Avoid alcohol and drugs",
        "Stay physically active",
        "Build a support network",
      ]
    } else {
      message =
        "Your assessment shows severe symptoms. Please reach out to a mental health professional or crisis service immediately."
      tips = [
        "Contact a psychiatrist urgently",
        "Call a crisis helpline if needed",
        "Reach out to trusted friends or family",
        "Avoid isolation",
        "Prioritize your safety",
      ]
    }
  } else {
    if (total <= 7) {
      message = "Your assessment shows normal to mild stress. Keep maintaining your healthy lifestyle."
      tips = [
        "Continue regular exercise",
        "Practice relaxation techniques",
        "Maintain social connections",
        "Get adequate sleep",
      ]
    } else if (total <= 15) {
      message = "Your assessment shows moderate stress. A therapist can help you manage these feelings."
      tips = [
        "Practice breathing exercises",
        "Try journaling or meditation",
        "Limit screen time before bed",
        "Talk to someone you trust",
        "Consider booking a therapy session",
      ]
    } else if (total <= 20) {
      message = "Your assessment shows moderately severe symptoms. Professional support is recommended."
      tips = [
        "Schedule an appointment with a mental health professional",
        "Practice self-care daily",
        "Maintain a regular routine",
        "Reach out to your support network",
      ]
    } else {
      message = "Your assessment shows severe symptoms. Please seek professional help immediately."
      tips = [
        "Contact a mental health professional today",
        "Reach out to a crisis helpline",
        "Tell someone you trust how you're feeling",
        "Prioritize your wellbeing",
      ]
    }
  }

  if (data.suicidalFlag) {
    message =
      "Your responses indicate you may be experiencing suicidal thoughts. Please reach out to a mental health professional or crisis service immediately."
    tips.unshift(
      "Contact a crisis helpline immediately",
      "Reach out to a trusted person",
      "Go to the nearest emergency room if in immediate danger",
    )
  }

  if (data.psychosisFlag) {
    message += " Your responses suggest possible psychosis symptoms. Please see a psychiatrist as soon as possible."
  }

  return {
    message: message,
    tips: tips,
    nextSteps:
      "Book a consultation with a mental health professional to discuss your results and create a personalized treatment plan.",
    generatedAt: new Date().toISOString(),
  }
}

export async function POST(request: Request) {
  try {
    const assessmentData: AssessmentData = await request.json()

    const doctorReport = generateDoctorReport(assessmentData)
    const patientReport = generatePatientReport(assessmentData)

    return Response.json({
      success: true,
      doctorReport,
      patientReport,
    })
  } catch (error) {
    console.error("Assessment API error:", error)
    return Response.json({ error: "Failed to generate assessment report" }, { status: 500 })
  }
}
