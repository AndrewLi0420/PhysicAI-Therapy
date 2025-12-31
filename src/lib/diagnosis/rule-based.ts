import { AssessmentFindings, CandidateInjury, Injury } from "@/lib/models";
import { injuries } from "@/lib/data";

/**
 * Rule-based narrowing engine
 * Uses deterministic scoring to filter and rank injury candidates
 * based on assessment findings
 */

interface ScoringWeight {
  locationMatch: number;
  mechanismMatch: number;
  painQualityMatch: number;
  sportMatch: number;
  testMatch: number;
  painRangeMatch: number;
}

// Scoring weights for different matching criteria
const WEIGHTS: ScoringWeight = {
  locationMatch: 100,    // Must match - this is the primary filter
  mechanismMatch: 25,    // How injury occurred
  painQualityMatch: 15,  // Type of pain described
  sportMatch: 10,        // Common in their sport
  testMatch: 20,         // Movement test results
  painRangeMatch: 10,    // Pain level in typical range
};

/**
 * Calculate match score between findings and a specific injury
 */
function calculateMatchScore(
  findings: AssessmentFindings,
  injury: Injury
): { score: number; matchedFactors: string[] } {
  let score = 0;
  const matchedFactors: string[] = [];

  // Location match - required base score
  if (findings.location === injury.location) {
    score += WEIGHTS.locationMatch;
    matchedFactors.push(`Location: ${injury.location}`);
  } else {
    // If location doesn't match, this injury is not relevant
    return { score: 0, matchedFactors: [] };
  }

  // Mechanism match
  if (injury.typicalMechanisms.includes(findings.mechanism)) {
    score += WEIGHTS.mechanismMatch;
    matchedFactors.push(`Mechanism: ${findings.mechanism}`);
  }

  // Pain quality match
  if (injury.painQualities?.includes(findings.painQuality)) {
    score += WEIGHTS.painQualityMatch;
    matchedFactors.push(`Pain quality: ${findings.painQuality}`);
  }

  // Sport match
  if (injury.commonInSports.includes(findings.sport)) {
    score += WEIGHTS.sportMatch;
    matchedFactors.push(`Common in ${findings.sport}`);
  }

  // Movement test matches
  if (findings.tests && findings.tests.length > 0) {
    const positiveTests = findings.tests.filter(
      (t) => t.painLevel >= 4 && t.completed
    );
    
    for (const test of positiveTests) {
      if (injury.aggravatingTests.some((at) => 
        test.testName.toLowerCase().includes(at.toLowerCase()) ||
        at.toLowerCase().includes(test.testName.toLowerCase())
      )) {
        score += WEIGHTS.testMatch;
        matchedFactors.push(`Positive test: ${test.testName}`);
      }
    }
  }

  // Pain range match
  if (injury.typicalPainRange) {
    if (
      findings.painScale >= injury.typicalPainRange.min &&
      findings.painScale <= injury.typicalPainRange.max
    ) {
      score += WEIGHTS.painRangeMatch;
      matchedFactors.push(`Pain level in typical range`);
    }
  }

  // Hallmark symptom matching based on pain timing
  const timingSymptomMap: Record<string, string[]> = {
    morning: ["stiffness", "morning"],
    night: ["night", "sleep"],
    activity_only: ["activity", "movement", "exercise"],
    constant: ["constant", "always"],
    intermittent: ["comes and goes", "intermittent"],
    after_rest: ["rest", "sitting", "prolonged"],
  };

  const relevantKeywords = timingSymptomMap[findings.timing] || [];
  for (const symptom of injury.hallmarkSymptoms) {
    if (relevantKeywords.some((kw) => symptom.toLowerCase().includes(kw))) {
      score += 5;
      matchedFactors.push(`Timing matches: ${findings.timing}`);
      break;
    }
  }

  return { score, matchedFactors };
}

/**
 * Check for red flag matches between findings and injury
 */
function checkRedFlagMatches(
  findings: AssessmentFindings,
  injury: Injury
): string[] {
  const matchedRedFlags: string[] = [];
  const activeRedFlags = Object.entries(findings.redFlags)
    .filter(([, value]) => value === true)
    .map(([key]) => key);

  // Map finding red flags to injury red flags
  const redFlagMapping: Record<string, string[]> = {
    numbnessTingling: ["numbness", "tingling", "nerve", "radicular"],
    instabilityGivingWay: ["instability", "giving way", "buckle", "locked"],
    unableToBearWeight: ["weight", "bear", "walk"],
    fever: ["fever", "infection"],
    nightPain: ["night", "sleep"],
    bowelBladderChanges: ["bowel", "bladder", "cauda"],
    significantSwelling: ["swelling", "effusion"],
    deformity: ["deformity", "fracture"],
  };

  for (const flag of activeRedFlags) {
    const keywords = redFlagMapping[flag] || [];
    for (const injuryFlag of injury.redFlags) {
      if (keywords.some((kw) => injuryFlag.toLowerCase().includes(kw))) {
        matchedRedFlags.push(injuryFlag);
      }
    }
  }

  return matchedRedFlags;
}

/**
 * Main rule-based narrowing function
 * Takes assessment findings and returns scored candidates
 */
export function ruleBasedNarrowing(
  findings: AssessmentFindings
): CandidateInjury[] {
  const candidates: CandidateInjury[] = [];

  for (const injury of injuries) {
    const { score, matchedFactors } = calculateMatchScore(findings, injury);
    
    // Only include if there's a location match (score > 0)
    if (score > 0) {
      candidates.push({
        injuryId: injury.id,
        injuryName: injury.name,
        score,
        matchedFactors,
        location: injury.location,
      });
    }
  }

  // Sort by score descending
  candidates.sort((a, b) => b.score - a.score);

  // Return top candidates (max 5 for AI to consider)
  return candidates.slice(0, 5);
}

/**
 * Check if any serious red flags are present
 * Returns true if immediate care should be recommended
 */
export function hasUrgentRedFlags(findings: AssessmentFindings): boolean {
  const urgentFlags = [
    findings.redFlags.bowelBladderChanges,
    findings.redFlags.fever,
    findings.redFlags.deformity,
    // Combination flags that increase urgency
    findings.redFlags.numbnessTingling && findings.redFlags.instabilityGivingWay,
    findings.redFlags.unableToBearWeight && findings.redFlags.significantSwelling,
  ];

  return urgentFlags.some((flag) => flag === true);
}

/**
 * Get all red flags that are active in findings
 */
export function getActiveRedFlags(findings: AssessmentFindings): string[] {
  const flagLabels: Record<string, string> = {
    numbnessTingling: "Numbness or tingling",
    instabilityGivingWay: "Joint instability or giving way",
    unableToBearWeight: "Unable to bear weight",
    fever: "Fever or chills",
    nightPain: "Severe night pain",
    bowelBladderChanges: "Bowel or bladder changes",
    significantSwelling: "Significant swelling",
    deformity: "Visible deformity",
  };

  return Object.entries(findings.redFlags)
    .filter(([, value]) => value === true)
    .map(([key]) => flagLabels[key] || key);
}

/**
 * Get injury by ID from the database
 */
export function getInjuryDetails(injuryId: string): Injury | undefined {
  return injuries.find((i) => i.id === injuryId);
}

