import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { 
  DiagnoseRequestSchema, 
  AiDiagnosisResult,
  AssessmentFindings,
  CandidateInjury 
} from "@/lib/models";
import { getInjuryById } from "@/lib/data";

/**
 * POST /api/ai/diagnose
 * Ranks injury candidates using AI and provides explanations
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request
    const parsed = DiagnoseRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request body", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { findings, candidates } = parsed.data;

    // Check if OpenAI API key is available
    const apiKey = process.env.OPENAI_API_KEY;
    
    if (apiKey) {
      // Use real AI
      const result = await getAiDiagnosis(apiKey, findings, candidates);
      return NextResponse.json(result);
    } else {
      // Return mock response
      const result = getMockDiagnosis(findings, candidates);
      return NextResponse.json(result);
    }
  } catch (error) {
    console.error("Diagnosis API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * Get AI-powered diagnosis using OpenAI
 */
async function getAiDiagnosis(
  apiKey: string,
  findings: AssessmentFindings,
  candidates: CandidateInjury[]
): Promise<AiDiagnosisResult> {
  const openai = new OpenAI({ apiKey });

  // Get detailed injury info for candidates
  const candidateDetails = candidates.map((c) => {
    const injury = getInjuryById(c.injuryId);
    return {
      ...c,
      hallmarkSymptoms: injury?.hallmarkSymptoms || [],
      differentialNotes: injury?.differentialNotes || "",
      redFlags: injury?.redFlags || [],
    };
  });

  const systemPrompt = `You are a physical therapy assessment AI assistant. Your role is to rank injury candidates based on assessment findings and provide educational guidance.

IMPORTANT RULES:
1. This is NOT a medical diagnosis - always frame as educational guidance
2. Be conservative with confidence levels
3. Highlight any red flags requiring professional evaluation
4. Provide actionable next steps
5. Respond ONLY with valid JSON matching the exact schema provided`;

  const userPrompt = `Based on the following assessment findings, rank the top 1-3 most likely conditions from the candidates provided.

ASSESSMENT FINDINGS:
- Location: ${findings.location}
- Mechanism: ${findings.mechanism}
- Pain Scale: ${findings.painScale}/10
- Pain Quality: ${findings.painQuality}
- Timing: ${findings.timing}
- Sport: ${findings.sport}
- Movement Tests: ${JSON.stringify(findings.tests)}
- Red Flags: ${JSON.stringify(findings.redFlags)}
${findings.notes ? `- Additional Notes: ${findings.notes}` : ""}

CANDIDATE CONDITIONS:
${JSON.stringify(candidateDetails, null, 2)}

Respond with ONLY this JSON structure (no markdown, no explanation):
{
  "ranked": [
    {
      "injuryId": "string",
      "injuryName": "string",
      "confidence": "low|medium|high",
      "why": ["reason1", "reason2", "reason3"],
      "whatToDoNext": ["action1", "action2", "action3"],
      "redFlags": ["any relevant red flags"]
    }
  ],
  "overallDisclaimer": "Educational guidance disclaimer",
  "seekCareNow": boolean
}`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.3,
      max_tokens: 1500,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("Empty AI response");
    }

    const result = JSON.parse(content) as AiDiagnosisResult;
    return result;
  } catch (error) {
    console.error("OpenAI API error:", error);
    // Fall back to mock on AI error
    return getMockDiagnosis(findings, candidates);
  }
}

/**
 * Generate realistic mock diagnosis when API key is not available
 */
function getMockDiagnosis(
  findings: AssessmentFindings,
  candidates: CandidateInjury[]
): AiDiagnosisResult {
  // Check for urgent red flags
  const urgentFlags = [
    findings.redFlags.bowelBladderChanges,
    findings.redFlags.fever,
    findings.redFlags.deformity,
  ].some(Boolean);

  const activeRedFlags = Object.entries(findings.redFlags)
    .filter(([, value]) => value)
    .map(([key]) => {
      const labels: Record<string, string> = {
        numbnessTingling: "Numbness or tingling present",
        instabilityGivingWay: "Joint instability reported",
        unableToBearWeight: "Unable to bear weight",
        fever: "Fever present - rule out infection",
        nightPain: "Night pain disrupting sleep",
        bowelBladderChanges: "Bowel/bladder changes - urgent evaluation needed",
        significantSwelling: "Significant swelling noted",
        deformity: "Visible deformity - possible fracture",
      };
      return labels[key] || key;
    });

  // Generate ranked results from candidates
  const ranked = candidates.slice(0, 3).map((candidate, index) => {
    const injury = getInjuryById(candidate.injuryId);
    
    // Confidence based on score and position
    let confidence: "low" | "medium" | "high";
    if (index === 0 && candidate.score > 150) {
      confidence = "high";
    } else if (candidate.score > 120) {
      confidence = "medium";
    } else {
      confidence = "low";
    }

    // Generate realistic reasons
    const why: string[] = [];
    
    if (candidate.matchedFactors.includes(`Location: ${findings.location}`)) {
      why.push(`Pain location (${findings.location}) matches typical presentation`);
    }
    if (candidate.matchedFactors.some(f => f.includes("Mechanism"))) {
      why.push(`${findings.mechanism} onset is consistent with this condition`);
    }
    if (candidate.matchedFactors.some(f => f.includes("sport"))) {
      why.push(`Commonly seen in ${findings.sport} athletes`);
    }
    if (injury?.hallmarkSymptoms[0]) {
      why.push(`Symptom pattern suggests: ${injury.hallmarkSymptoms[0]}`);
    }
    if (candidate.matchedFactors.some(f => f.includes("test"))) {
      why.push("Positive movement test findings support this");
    }

    // Ensure we have at least 2 reasons
    if (why.length < 2) {
      why.push("Based on combined assessment findings");
      why.push("Matches typical symptom pattern");
    }

    // Generate next steps
    const whatToDoNext = [
      "Follow the personalized recovery plan provided",
      "Monitor symptoms - note any changes in pain or function",
    ];

    if (injury?.recoveryTimeWeeks) {
      whatToDoNext.push(
        `Expected recovery: ${injury.recoveryTimeWeeks.min}-${injury.recoveryTimeWeeks.max} weeks with consistent rehab`
      );
    }
    
    whatToDoNext.push("If symptoms worsen or don't improve in 2 weeks, seek professional evaluation");

    // Include relevant red flags for this condition
    const conditionRedFlags = activeRedFlags.length > 0 
      ? activeRedFlags.slice(0, 2) 
      : [];

    return {
      injuryId: candidate.injuryId,
      injuryName: candidate.injuryName,
      confidence,
      why: why.slice(0, 4),
      whatToDoNext: whatToDoNext.slice(0, 4),
      redFlags: conditionRedFlags,
    };
  });

  // Ensure we have at least one result
  if (ranked.length === 0) {
    ranked.push({
      injuryId: "general-strain",
      injuryName: "General Musculoskeletal Strain",
      confidence: "low",
      why: [
        "Based on your symptoms, a general strain pattern is possible",
        "More specific assessment may be needed",
      ],
      whatToDoNext: [
        "Consider professional evaluation for accurate diagnosis",
        "Start with gentle mobility and adequate rest",
        "Monitor symptoms closely over the next week",
      ],
      redFlags: activeRedFlags,
    });
  }

  // Generate appropriate disclaimer
  let overallDisclaimer: string;
  if (urgentFlags) {
    overallDisclaimer = "⚠️ IMPORTANT: Your responses indicate symptoms that require prompt medical evaluation. While this educational content may be helpful, please consult a healthcare provider as soon as possible. This assessment is not a medical diagnosis and should not delay professional care.";
  } else if (activeRedFlags.length > 0) {
    overallDisclaimer = "NOTICE: Some concerning symptoms were identified. This educational guidance is meant to support, not replace, professional medical advice. If symptoms persist, worsen, or you have concerns, please consult a qualified healthcare provider for proper evaluation.";
  } else {
    overallDisclaimer = "This assessment provides educational guidance only and is not a medical diagnosis. The information is based on common injury patterns and should complement, not replace, professional medical advice. If symptoms persist beyond 2 weeks or worsen, please consult a healthcare provider.";
  }

  return {
    ranked,
    overallDisclaimer,
    seekCareNow: urgentFlags,
  };
}

