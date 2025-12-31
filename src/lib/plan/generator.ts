import { 
  AssessmentFindings, 
  RecoveryPlan, 
  RecoveryPlanSchema,
  PlanExercise,
  WorkoutDay,
  RecoveryPhase 
} from "@/lib/models";
import { exercises, getExercisesForRecovery } from "@/lib/data";
import { generateId } from "@/lib/utils";

/**
 * Generate a personalized recovery plan
 * Combines AI personalization with exercise template library
 */
export async function generatePlan(
  findings: AssessmentFindings,
  selectedInjury: { injuryId: string; injuryName: string },
  sport: string
): Promise<RecoveryPlan> {
  try {
    const response = await fetch("/api/ai/plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ findings, selectedInjury, sport }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Validate response against schema
    const parsed = RecoveryPlanSchema.safeParse(data);
    
    if (parsed.success) {
      return parsed.data;
    } else {
      console.warn("Plan validation failed, using fallback:", parsed.error);
      return createFallbackPlan(findings, selectedInjury, sport);
    }
  } catch (error) {
    console.error("Plan generation error:", error);
    return createFallbackPlan(findings, selectedInjury, sport);
  }
}

/**
 * Create a fallback plan using the exercise library
 */
function createFallbackPlan(
  findings: AssessmentFindings,
  selectedInjury: { injuryId: string; injuryName: string },
  sport: string
): RecoveryPlan {
  const location = findings.location;
  const planId = generateId();

  // Get exercises for this region
  const mobilityExercises = getExercisesForRecovery(location, ["mobility"]);
  const strengthExercises = getExercisesForRecovery(location, ["strength", "control"]);
  const plyoExercises = getExercisesForRecovery(location, ["plyo", "endurance"]);

  // Phase 1: Pain Reduction & Mobility (Week 1-2)
  const phase1 = createPhase(
    1,
    "Pain Reduction & Mobility",
    "Reduce pain and inflammation while restoring basic range of motion",
    3,
    mobilityExercises.slice(0, 4),
    [
      "Stop any exercise that causes sharp pain above 4/10",
      "Mild discomfort (3/10 or less) is acceptable",
      "Ice after exercises if swelling present",
    ]
  );

  // Phase 2: Strength & Control (Week 3-6)
  const phase2 = createPhase(
    2,
    "Strength & Control",
    "Build strength and neuromuscular control in the affected area",
    4,
    [...mobilityExercises.slice(0, 2), ...strengthExercises.slice(0, 4)],
    [
      "Some muscle fatigue is expected and normal",
      "Pain should stay below 3/10 during exercises",
      "Progress only when current level feels easy",
    ]
  );

  // Phase 3: Return to Sport (Week 7+)
  const phase3 = createPhase(
    3,
    "Return to Sport",
    `Sport-specific preparation for ${sport}`,
    5,
    [...strengthExercises.slice(0, 3), ...plyoExercises.slice(0, 3)],
    [
      "Gradually increase intensity and volume",
      "Monitor for any symptom flare-ups",
      "Full return when pain-free with sport-specific movements",
    ]
  );

  return {
    planId,
    selectedInjury,
    sport,
    phases: [phase1, phase2, phase3],
    createdAt: new Date().toISOString(),
  };
}

/**
 * Create a recovery phase with workout days
 */
function createPhase(
  phaseNumber: number,
  title: string,
  goal: string,
  weeklyFrequency: number,
  exerciseTemplates: typeof exercises,
  painGuidance: string[]
): RecoveryPhase {
  const days: WorkoutDay[] = [];
  
  // Create workout days for the phase
  const daysPerPhase = phaseNumber === 1 ? 6 : phaseNumber === 2 ? 12 : 15;
  
  for (let i = 0; i < daysPerPhase; i++) {
    const dayNumber = i + 1;
    const isRestDay = (dayNumber % Math.ceil(7 / weeklyFrequency)) === 0;
    
    if (!isRestDay) {
      const dayExercises = selectExercisesForDay(
        exerciseTemplates,
        phaseNumber,
        dayNumber
      );
      
      days.push({
        dayId: `phase${phaseNumber}-day${dayNumber}`,
        title: getDayTitle(phaseNumber, dayNumber),
        estimatedMinutes: calculateDuration(dayExercises),
        exercises: dayExercises,
      });
    }
  }

  return {
    phase: phaseNumber,
    title,
    goal,
    weeklyFrequency,
    painGuidance,
    days,
  };
}

/**
 * Select and adapt exercises for a specific day
 */
function selectExercisesForDay(
  templates: typeof exercises,
  phase: number,
  dayNumber: number
): PlanExercise[] {
  // Vary the exercises slightly each day
  const startIndex = (dayNumber - 1) % Math.max(templates.length - 2, 1);
  const selectedTemplates = templates.slice(startIndex, startIndex + 4);
  
  // If we don't have enough, wrap around
  if (selectedTemplates.length < 4 && templates.length > 0) {
    const remaining = 4 - selectedTemplates.length;
    selectedTemplates.push(...templates.slice(0, remaining));
  }

  return selectedTemplates.map((template) => {
    // Adjust sets/reps based on phase
    const { sets, reps, restSeconds } = adjustForPhase(
      template.setsRepsTempoRest,
      phase
    );

    return {
      exerciseId: template.id,
      name: template.name,
      sets,
      reps,
      tempo: template.setsRepsTempoRest.tempo,
      restSeconds,
      cues: template.cues.slice(0, 3),
      videoPlaceholderUrl: template.videoPlaceholderUrl,
      progressionRule: template.progressionRule,
    };
  });
}

/**
 * Adjust exercise parameters based on recovery phase
 */
function adjustForPhase(
  base: { sets: number; reps: string; tempo: string; restSeconds: number },
  phase: number
): { sets: number; reps: string; restSeconds: number } {
  switch (phase) {
    case 1:
      // Lower volume, longer rest for early recovery
      return {
        sets: Math.max(2, base.sets - 1),
        reps: base.reps,
        restSeconds: base.restSeconds + 15,
      };
    case 2:
      // Standard volume
      return {
        sets: base.sets,
        reps: base.reps,
        restSeconds: base.restSeconds,
      };
    case 3:
      // Higher volume, shorter rest for conditioning
      return {
        sets: base.sets + 1,
        reps: base.reps.includes("-") ? base.reps : `${parseInt(base.reps) + 2}`,
        restSeconds: Math.max(30, base.restSeconds - 15),
      };
    default:
      return { sets: base.sets, reps: base.reps, restSeconds: base.restSeconds };
  }
}

/**
 * Get a descriptive title for the workout day
 */
function getDayTitle(phase: number, dayNumber: number): string {
  const phaseTitles: Record<number, string[]> = {
    1: [
      "Gentle Mobility",
      "Pain-Free Movement",
      "Range Restoration",
      "Active Recovery",
      "Mobility Flow",
      "Gentle Activation",
    ],
    2: [
      "Foundation Strength",
      "Control Training",
      "Stability Focus",
      "Strength Building",
      "Neuromuscular Control",
      "Progressive Loading",
      "Functional Strength",
      "Movement Quality",
      "Load Tolerance",
      "Strength Endurance",
      "Control & Strength",
      "Building Resilience",
    ],
    3: [
      "Power Development",
      "Sport Preparation",
      "Dynamic Movement",
      "Performance Training",
      "Return to Play",
      "Sport-Specific",
      "High Intensity",
      "Plyometric Focus",
      "Agility Training",
      "Full Integration",
      "Competition Ready",
      "Peak Performance",
      "Sport Simulation",
      "Final Progression",
      "Return to Sport",
    ],
  };

  const titles = phaseTitles[phase] || ["Workout"];
  return titles[(dayNumber - 1) % titles.length];
}

/**
 * Calculate estimated workout duration
 */
function calculateDuration(exercises: PlanExercise[]): number {
  let totalSeconds = 0;
  
  for (const exercise of exercises) {
    // Estimate time per set (30 seconds average)
    const setTime = 30;
    // Parse reps for time-based exercises
    const isTimeBased = exercise.reps.includes("s") || exercise.reps.includes("hold");
    
    if (isTimeBased) {
      const seconds = parseInt(exercise.reps) || 30;
      totalSeconds += exercise.sets * seconds;
    } else {
      totalSeconds += exercise.sets * setTime;
    }
    
    // Add rest time between sets
    totalSeconds += (exercise.sets - 1) * exercise.restSeconds;
    
    // Add transition time between exercises
    totalSeconds += 30;
  }

  return Math.ceil(totalSeconds / 60);
}

