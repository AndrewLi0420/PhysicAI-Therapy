import { 
  AssessmentFindings, 
  CandidateInjury, 
  AiDiagnosisResult,
  AiDiagnosisResultSchema 
} from "@/lib/models";
import { hasUrgentRedFlags, getActiveRedFlags, getInjuryDetails } from "./rule-based";

/**
 * Call the AI ranking API to get detailed diagnosis results
 * Falls back to deterministic ranking if AI fails
 */
export async function aiRankAndExplain(
  findings: AssessmentFindings,
  candidates: CandidateInjury[]
): Promise<AiDiagnosisResult> {
  try {
    const response = await fetch("/api/ai/diagnose", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ findings, candidates }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Validate response against schema
    const parsed = AiDiagnosisResultSchema.safeParse(data);
    
    if (parsed.success) {
      return parsed.data;
    } else {
      console.warn("AI response validation failed, using fallback:", parsed.error);
      return createFallbackResult(findings, candidates);
    }
  } catch (error) {
    console.error("AI diagnosis error:", error);
    return createFallbackResult(findings, candidates);
  }
}

/**
 * Create a fallback diagnosis result from rule-based candidates
 * Used when AI is unavailable or returns invalid data
 */
function createFallbackResult(
  findings: AssessmentFindings,
  candidates: CandidateInjury[]
): AiDiagnosisResult {
  const seekCareNow = hasUrgentRedFlags(findings);
  const activeRedFlags = getActiveRedFlags(findings);
  
  // Take top 3 candidates
  const topCandidates = candidates.slice(0, 3);
  
  const ranked = topCandidates.map((candidate, index) => {
    const injury = getInjuryDetails(candidate.injuryId);
    
    // Determine confidence based on score and position
    let confidence: "low" | "medium" | "high";
    if (index === 0 && candidate.score > 150) {
      confidence = "high";
    } else if (candidate.score > 120) {
      confidence = "medium";
    } else {
      confidence = "low";
    }

    // Generate why reasons from matched factors
    const why = candidate.matchedFactors.slice(0, 3);
    if (injury) {
      why.push(injury.hallmarkSymptoms[0]);
    }

    // Generate next steps
    const whatToDoNext = [
      "Continue with the personalized recovery plan",
      "Monitor symptoms over the next 1-2 weeks",
      "If pain worsens or new symptoms develop, seek professional evaluation",
    ];

    if (injury && injury.recoveryTimeWeeks) {
      whatToDoNext.push(
        `Typical recovery: ${injury.recoveryTimeWeeks.min}-${injury.recoveryTimeWeeks.max} weeks with proper management`
      );
    }

    return {
      injuryId: candidate.injuryId,
      injuryName: candidate.injuryName,
      confidence,
      why,
      whatToDoNext,
      redFlags: activeRedFlags.slice(0, 2),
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
        "More information may be needed for specific diagnosis",
      ],
      whatToDoNext: [
        "Consider professional evaluation for accurate diagnosis",
        "Start with gentle mobility and rest",
        "Monitor symptoms closely",
      ],
      redFlags: activeRedFlags,
    });
  }

  return {
    ranked,
    overallDisclaimer: generateDisclaimer(seekCareNow),
    seekCareNow,
  };
}

/**
 * Generate appropriate disclaimer based on red flag status
 */
function generateDisclaimer(seekCareNow: boolean): string {
  if (seekCareNow) {
    return "⚠️ IMPORTANT: Your responses indicate symptoms that warrant prompt medical evaluation. While this educational content may be helpful, please consult a healthcare provider soon. This is not a medical diagnosis.";
  }
  
  return "This assessment provides educational guidance only and is not a medical diagnosis. The suggestions are based on common injury patterns and should not replace professional medical advice. If symptoms persist, worsen, or you have concerns, please consult a qualified healthcare provider.";
}

/**
 * Run the complete diagnosis pipeline
 */
export async function runDiagnosis(
  findings: AssessmentFindings,
  candidates: CandidateInjury[]
): Promise<AiDiagnosisResult> {
  // Add pre-diagnosis checks
  if (candidates.length === 0) {
    return {
      ranked: [{
        injuryId: "unspecified",
        injuryName: "Unspecified Condition",
        confidence: "low",
        why: [
          "Unable to match symptoms to known patterns",
          "Professional evaluation recommended",
        ],
        whatToDoNext: [
          "Consult a physical therapist or physician",
          "Keep a symptom diary",
          "Note what makes symptoms better or worse",
        ],
        redFlags: getActiveRedFlags(findings),
      }],
      overallDisclaimer: "Unable to provide specific guidance. Please seek professional evaluation.",
      seekCareNow: hasUrgentRedFlags(findings),
    };
  }

  return aiRankAndExplain(findings, candidates);
}

