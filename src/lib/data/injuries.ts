import { Injury } from "@/lib/models";

/**
 * Comprehensive injury database for the diagnosis engine
 * Each injury includes clinical markers for rule-based matching
 */
export const injuries: Injury[] = [
  // KNEE INJURIES
  {
    id: "patellofemoral-pain",
    name: "Patellofemoral Pain Syndrome",
    location: "knee",
    typicalMechanisms: ["overuse", "gradual"],
    hallmarkSymptoms: [
      "Pain around or behind kneecap",
      "Pain with stairs (especially going down)",
      "Pain after prolonged sitting",
      "Grinding or popping sensation",
      "Pain with squatting or lunging",
    ],
    aggravatingTests: ["squat", "single-leg-squat", "stairs-down", "prolonged-sitting"],
    redFlags: [],
    commonInSports: ["running", "cycling", "volleyball", "basketball"],
    differentialNotes: "Often confused with patellar tendinopathy. Key difference: PFPS is diffuse around patella, tendinopathy is focal at inferior pole.",
    painQualities: ["aching", "dull"],
    typicalPainRange: { min: 3, max: 7 },
    recoveryTimeWeeks: { min: 4, max: 12 },
  },
  {
    id: "meniscus-irritation",
    name: "Meniscus Irritation (Non-Locked)",
    location: "knee",
    typicalMechanisms: ["acute", "impact", "overuse"],
    hallmarkSymptoms: [
      "Joint line tenderness",
      "Pain with twisting motions",
      "Swelling after activity",
      "Catching or clicking sensation",
      "Pain with deep squat",
    ],
    aggravatingTests: ["mcmurrays", "deep-squat", "twist-test"],
    redFlags: ["locked-knee", "complete-inability-to-bend"],
    commonInSports: ["soccer", "basketball", "tennis", "volleyball"],
    differentialNotes: "If knee locks in position or cannot fully extend, may indicate bucket handle tear requiring urgent evaluation.",
    painQualities: ["sharp", "aching"],
    typicalPainRange: { min: 4, max: 8 },
    recoveryTimeWeeks: { min: 4, max: 16 },
  },
  {
    id: "patellar-tendinopathy",
    name: "Patellar Tendinopathy (Jumper's Knee)",
    location: "knee",
    typicalMechanisms: ["overuse", "gradual"],
    hallmarkSymptoms: [
      "Focal pain at base of kneecap",
      "Pain with jumping/landing",
      "Stiffness after rest",
      "Pain improves with warmup",
      "Tenderness at patellar tendon",
    ],
    aggravatingTests: ["single-leg-squat", "hop-test", "decline-squat"],
    redFlags: [],
    commonInSports: ["volleyball", "basketball", "running", "crossfit"],
    differentialNotes: "Pain should be focal and reproducible at inferior patellar pole. Diffuse pain suggests PFPS instead.",
    painQualities: ["sharp", "aching"],
    typicalPainRange: { min: 4, max: 8 },
    recoveryTimeWeeks: { min: 8, max: 24 },
  },

  // ANKLE INJURIES
  {
    id: "lateral-ankle-sprain",
    name: "Lateral Ankle Sprain",
    location: "ankle",
    typicalMechanisms: ["acute", "impact"],
    hallmarkSymptoms: [
      "Pain on outside of ankle",
      "Swelling over lateral malleolus",
      "History of 'rolling' the ankle",
      "Bruising may develop",
      "Difficulty bearing weight initially",
    ],
    aggravatingTests: ["anterior-drawer", "talar-tilt", "single-leg-balance"],
    redFlags: ["unable-to-bear-weight-4-steps", "severe-deformity", "point-tenderness-bone"],
    commonInSports: ["basketball", "volleyball", "soccer", "tennis", "running"],
    differentialNotes: "Ottawa ankle rules: if unable to bear weight for 4 steps or bone tenderness at specific locations, X-ray indicated.",
    painQualities: ["sharp", "throbbing"],
    typicalPainRange: { min: 5, max: 9 },
    recoveryTimeWeeks: { min: 2, max: 12 },
  },
  {
    id: "achilles-tendinopathy",
    name: "Achilles Tendinopathy",
    location: "ankle",
    typicalMechanisms: ["overuse", "gradual"],
    hallmarkSymptoms: [
      "Pain in back of heel/lower calf",
      "Morning stiffness",
      "Pain at start of activity that may ease",
      "Thickening of tendon",
      "Pain with calf raises",
    ],
    aggravatingTests: ["calf-raise", "hop-test", "tendon-squeeze"],
    redFlags: ["sudden-pop-sound", "gap-in-tendon", "complete-inability-to-raise-heel"],
    commonInSports: ["running", "basketball", "tennis", "soccer", "volleyball"],
    differentialNotes: "Sudden onset with 'pop' or gap in tendon suggests rupture requiring immediate evaluation. Gradual onset more consistent with tendinopathy.",
    painQualities: ["aching", "burning"],
    typicalPainRange: { min: 3, max: 7 },
    recoveryTimeWeeks: { min: 8, max: 24 },
  },
  {
    id: "plantar-fasciitis",
    name: "Plantar Fasciitis",
    location: "ankle",
    typicalMechanisms: ["overuse", "gradual"],
    hallmarkSymptoms: [
      "Pain on bottom of heel",
      "Worst with first steps in morning",
      "Pain after prolonged standing",
      "Pain improves with walking then returns",
      "Tenderness at heel attachment",
    ],
    aggravatingTests: ["windlass-test", "palpation-medial-heel", "prolonged-standing"],
    redFlags: [],
    commonInSports: ["running", "basketball", "tennis", "crossfit"],
    differentialNotes: "Classic pattern is severe morning pain that improves then worsens with activity. Bilateral involvement may suggest systemic cause.",
    painQualities: ["sharp", "stabbing"],
    typicalPainRange: { min: 4, max: 8 },
    recoveryTimeWeeks: { min: 6, max: 18 },
  },

  // SHOULDER INJURIES
  {
    id: "rotator-cuff-tendinopathy",
    name: "Rotator Cuff Tendinopathy",
    location: "shoulder",
    typicalMechanisms: ["overuse", "gradual"],
    hallmarkSymptoms: [
      "Pain with overhead activities",
      "Night pain lying on affected side",
      "Weakness with arm elevation",
      "Pain reaching behind back",
      "Gradual onset over weeks/months",
    ],
    aggravatingTests: ["empty-can", "external-rotation-strength", "hawkins-kennedy"],
    redFlags: ["complete-inability-to-lift-arm", "severe-trauma-with-weakness"],
    commonInSports: ["volleyball", "swimming", "tennis", "crossfit", "lifting"],
    differentialNotes: "Acute weakness after trauma may indicate tear. Gradual weakness more consistent with tendinopathy. Consider age - degenerative changes more common >40.",
    painQualities: ["aching", "dull"],
    typicalPainRange: { min: 3, max: 7 },
    recoveryTimeWeeks: { min: 6, max: 16 },
  },
  {
    id: "shoulder-impingement",
    name: "Shoulder Impingement / Subacromial Pain",
    location: "shoulder",
    typicalMechanisms: ["overuse", "gradual"],
    hallmarkSymptoms: [
      "Pain with arm elevation 60-120 degrees",
      "Painful arc motion",
      "Pain reaching across body",
      "Difficulty sleeping on side",
      "Weakness with sustained positions",
    ],
    aggravatingTests: ["neers", "hawkins-kennedy", "painful-arc"],
    redFlags: [],
    commonInSports: ["volleyball", "swimming", "tennis", "lifting", "crossfit"],
    differentialNotes: "Often overlaps with rotator cuff pathology. Key feature is the 'painful arc' - pain in mid-range of elevation that eases at end range.",
    painQualities: ["sharp", "aching"],
    typicalPainRange: { min: 4, max: 7 },
    recoveryTimeWeeks: { min: 6, max: 12 },
  },

  // BACK INJURIES
  {
    id: "low-back-strain",
    name: "Low Back Muscle Strain",
    location: "back",
    typicalMechanisms: ["acute", "overuse", "impact"],
    hallmarkSymptoms: [
      "Localized low back pain",
      "Muscle tightness and spasm",
      "Pain with bending or twisting",
      "Pain worse with prolonged positions",
      "No leg symptoms",
    ],
    aggravatingTests: ["forward-bend", "side-bend", "rotation"],
    redFlags: [],
    commonInSports: ["lifting", "crossfit", "running", "basketball", "soccer"],
    differentialNotes: "Key differentiator from disc issues: no radiating leg symptoms, no numbness/tingling. Pain is muscular in quality and localized.",
    painQualities: ["aching", "sharp"],
    typicalPainRange: { min: 4, max: 8 },
    recoveryTimeWeeks: { min: 2, max: 6 },
  },
  {
    id: "lumbar-radiculopathy",
    name: "Lumbar Radiculopathy (Nerve Involvement Screen)",
    location: "back",
    typicalMechanisms: ["acute", "gradual", "overuse"],
    hallmarkSymptoms: [
      "Pain radiating into leg",
      "Numbness or tingling in leg/foot",
      "Weakness in leg muscles",
      "Pain worse with sitting",
      "Pain with coughing/sneezing",
    ],
    aggravatingTests: ["straight-leg-raise", "slump-test"],
    redFlags: [
      "bowel-bladder-dysfunction",
      "saddle-numbness",
      "progressive-weakness",
      "bilateral-leg-symptoms",
    ],
    commonInSports: ["lifting", "crossfit", "running"],
    differentialNotes: "RED FLAG: Any bowel/bladder changes or saddle numbness requires IMMEDIATE medical evaluation (cauda equina syndrome). Progressive weakness also warrants urgent care.",
    painQualities: ["sharp", "burning", "stabbing"],
    typicalPainRange: { min: 5, max: 9 },
    recoveryTimeWeeks: { min: 6, max: 24 },
  },

  // HIP INJURIES
  {
    id: "hip-flexor-strain",
    name: "Hip Flexor Strain",
    location: "hip",
    typicalMechanisms: ["acute", "overuse"],
    hallmarkSymptoms: [
      "Pain in front of hip/groin",
      "Pain with hip flexion",
      "Pain with sprinting or kicking",
      "Tightness in hip when walking",
      "Pain going up stairs",
    ],
    aggravatingTests: ["resisted-hip-flexion", "thomas-test", "sprint-test"],
    redFlags: [],
    commonInSports: ["soccer", "running", "basketball", "cycling"],
    differentialNotes: "Location is key - anterior hip/groin. Lateral hip pain more suggestive of trochanteric pathology. Deep groin pain may indicate labral involvement.",
    painQualities: ["sharp", "aching"],
    typicalPainRange: { min: 4, max: 7 },
    recoveryTimeWeeks: { min: 2, max: 8 },
  },
  {
    id: "greater-trochanteric-pain",
    name: "Greater Trochanteric Pain Syndrome",
    location: "hip",
    typicalMechanisms: ["overuse", "gradual"],
    hallmarkSymptoms: [
      "Pain on outside of hip",
      "Pain lying on affected side",
      "Pain with prolonged standing",
      "Pain going up stairs",
      "Tenderness over greater trochanter",
    ],
    aggravatingTests: ["single-leg-stance", "side-lying", "resisted-abduction"],
    redFlags: [],
    commonInSports: ["running", "cycling", "crossfit"],
    differentialNotes: "Previously called trochanteric bursitis but now understood as tendinopathy of gluteal muscles. Location is key diagnostic factor.",
    painQualities: ["aching", "dull"],
    typicalPainRange: { min: 3, max: 7 },
    recoveryTimeWeeks: { min: 6, max: 16 },
  },

  // WRIST INJURIES
  {
    id: "wrist-sprain",
    name: "Wrist Sprain",
    location: "wrist",
    typicalMechanisms: ["acute", "impact"],
    hallmarkSymptoms: [
      "Pain with wrist movement",
      "Swelling around wrist",
      "History of fall on outstretched hand",
      "Bruising may develop",
      "Decreased grip strength",
    ],
    aggravatingTests: ["wrist-flexion-extension", "grip-strength", "weight-bearing"],
    redFlags: ["severe-deformity", "anatomical-snuffbox-tenderness", "complete-numbness"],
    commonInSports: ["basketball", "volleyball", "cycling", "crossfit", "lifting"],
    differentialNotes: "Anatomical snuffbox tenderness suggests possible scaphoid fracture - requires X-ray even if initial films negative. May need follow-up imaging.",
    painQualities: ["sharp", "aching"],
    typicalPainRange: { min: 4, max: 8 },
    recoveryTimeWeeks: { min: 2, max: 8 },
  },
  {
    id: "de-quervains",
    name: "De Quervain's Tenosynovitis",
    location: "wrist",
    typicalMechanisms: ["overuse", "gradual"],
    hallmarkSymptoms: [
      "Pain on thumb side of wrist",
      "Pain with gripping",
      "Pain with thumb movements",
      "Swelling at base of thumb",
      "Pain with Finkelstein test",
    ],
    aggravatingTests: ["finkelstein", "grip-strength", "thumb-extension"],
    redFlags: [],
    commonInSports: ["tennis", "lifting", "crossfit", "cycling"],
    differentialNotes: "Finkelstein test is highly specific - pain reproduced when thumb tucked into fist and wrist deviated toward pinky side.",
    painQualities: ["sharp", "aching"],
    typicalPainRange: { min: 4, max: 7 },
    recoveryTimeWeeks: { min: 4, max: 12 },
  },
];

/**
 * Get injury by ID
 */
export function getInjuryById(id: string): Injury | undefined {
  return injuries.find((injury) => injury.id === id);
}

/**
 * Get injuries by location
 */
export function getInjuriesByLocation(location: string): Injury[] {
  return injuries.filter((injury) => injury.location === location);
}

/**
 * Get all unique body locations
 */
export function getAllLocations(): string[] {
  return [...new Set(injuries.map((injury) => injury.location))];
}

