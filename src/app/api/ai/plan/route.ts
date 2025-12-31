import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { 
  PlanRequestSchema, 
  RecoveryPlan,
  AssessmentFindings 
} from "@/lib/models";
import { getExercisesForRecovery } from "@/lib/data";
import { generateId } from "@/lib/utils";

/**
 * POST /api/ai/plan
 * Generates a personalized recovery plan
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request
    const parsed = PlanRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request body", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { findings, selectedInjury, sport } = parsed.data;

    // Check if OpenAI API key is available
    const apiKey = process.env.OPENAI_API_KEY;
    
    if (apiKey) {
      // Use real AI for personalization hints, but still use our exercise library
      const result = await getAiPlan(apiKey, findings, selectedInjury, sport);
      return NextResponse.json(result);
    } else {
      // Return mock response using exercise library
      const result = getMockPlan(findings, selectedInjury, sport);
      return NextResponse.json(result);
    }
  } catch (error) {
    console.error("Plan API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * Get AI-enhanced plan using OpenAI
 */
async function getAiPlan(
  apiKey: string,
  findings: AssessmentFindings,
  selectedInjury: { injuryId: string; injuryName: string },
  sport: string
): Promise<RecoveryPlan> {
  const openai = new OpenAI({ apiKey });

  // Get available exercises for this region
  const region = findings.location;
  const mobilityExercises = getExercisesForRecovery(region, ["mobility"]);
  const strengthExercises = getExercisesForRecovery(region, ["strength", "control"]);
  const plyoExercises = getExercisesForRecovery(region, ["plyo", "endurance"]);

  const systemPrompt = `You are a physical therapy plan generator. Create evidence-based recovery plans using ONLY the exercises provided. Each plan should have 3 phases with progressive exercises.

IMPORTANT:
1. Use ONLY exercise IDs from the provided lists
2. Progress from mobility → strength → sport-specific
3. Include pain monitoring guidance
4. Keep plans realistic and achievable`;

  const userPrompt = `Create a recovery plan for:
- Injury: ${selectedInjury.injuryName}
- Location: ${findings.location}
- Sport Goal: ${sport}
- Current Pain: ${findings.painScale}/10
- Pain Timing: ${findings.timing}

AVAILABLE EXERCISES (use these IDs only):
Mobility: ${JSON.stringify(mobilityExercises.map(e => ({ id: e.id, name: e.name })))}
Strength: ${JSON.stringify(strengthExercises.map(e => ({ id: e.id, name: e.name })))}
Power/Plyo: ${JSON.stringify(plyoExercises.map(e => ({ id: e.id, name: e.name })))}

Respond with ONLY valid JSON matching this schema:
{
  "planId": "string",
  "selectedInjury": { "injuryId": "string", "injuryName": "string" },
  "sport": "string",
  "phases": [
    {
      "phase": 1,
      "title": "Phase Title",
      "goal": "Phase goal description",
      "weeklyFrequency": 3,
      "painGuidance": ["guidance1", "guidance2"],
      "days": [
        {
          "dayId": "unique-id",
          "title": "Day Title",
          "estimatedMinutes": 20,
          "exercises": [
            {
              "exerciseId": "from-provided-list",
              "name": "Exercise Name",
              "sets": 3,
              "reps": "10",
              "tempo": "2-0-2",
              "restSeconds": 45,
              "cues": ["cue1", "cue2"],
              "videoPlaceholderUrl": "/exercises/example.svg",
              "progressionRule": "When to progress"
            }
          ]
        }
      ]
    }
  ]
}`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.4,
      max_tokens: 4000,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("Empty AI response");
    }

    const result = JSON.parse(content) as RecoveryPlan;
    
    // Ensure planId and timestamps
    result.planId = result.planId || generateId();
    result.createdAt = new Date().toISOString();
    
    return result;
  } catch (error) {
    console.error("OpenAI plan error:", error);
    // Fall back to mock on AI error
    return getMockPlan(findings, selectedInjury, sport);
  }
}

/**
 * Generate realistic mock plan when API key is not available
 */
function getMockPlan(
  findings: AssessmentFindings,
  selectedInjury: { injuryId: string; injuryName: string },
  sport: string
): RecoveryPlan {
  const planId = generateId();
  const region = findings.location;

  // Get exercises for this region
  const mobilityExercises = getExercisesForRecovery(region, ["mobility"]);
  const strengthExercises = getExercisesForRecovery(region, ["strength", "control"]);
  const plyoExercises = getExercisesForRecovery(region, ["plyo", "endurance"]);

  // Helper to create exercises from templates
  const createExerciseFromTemplate = (template: typeof mobilityExercises[0], phaseMultiplier: number) => ({
    exerciseId: template.id,
    name: template.name,
    sets: Math.max(2, Math.min(4, template.setsRepsTempoRest.sets + Math.floor(phaseMultiplier / 2))),
    reps: template.setsRepsTempoRest.reps,
    tempo: template.setsRepsTempoRest.tempo,
    restSeconds: Math.max(30, template.setsRepsTempoRest.restSeconds - (phaseMultiplier * 5)),
    cues: template.cues.slice(0, 3),
    videoPlaceholderUrl: template.videoPlaceholderUrl,
    progressionRule: template.progressionRule,
  });

  return {
    planId,
    selectedInjury,
    sport,
    createdAt: new Date().toISOString(),
    phases: [
      // Phase 1: Pain Reduction & Mobility
      {
        phase: 1,
        title: "Pain Reduction & Mobility",
        goal: "Reduce pain and restore basic range of motion while protecting the healing tissue",
        weeklyFrequency: 3,
        painGuidance: [
          "Stop any exercise that causes sharp pain above 4/10",
          "Mild discomfort (3/10 or less) is acceptable and expected",
          "Apply ice for 15-20 minutes after exercises if swelling present",
          "Rest if pain persists more than 24 hours after exercise",
        ],
        days: [
          {
            dayId: "p1-d1",
            title: "Gentle Mobility Flow",
            estimatedMinutes: 15,
            exercises: mobilityExercises.slice(0, 3).map(e => createExerciseFromTemplate(e, 0)),
          },
          {
            dayId: "p1-d2",
            title: "Range Restoration",
            estimatedMinutes: 18,
            exercises: mobilityExercises.slice(1, 4).map(e => createExerciseFromTemplate(e, 0)),
          },
          {
            dayId: "p1-d3",
            title: "Active Recovery",
            estimatedMinutes: 15,
            exercises: mobilityExercises.slice(0, 3).map(e => createExerciseFromTemplate(e, 0)),
          },
          {
            dayId: "p1-d4",
            title: "Mobility & Activation",
            estimatedMinutes: 20,
            exercises: [...mobilityExercises.slice(0, 2), ...strengthExercises.slice(0, 1)].map(e => createExerciseFromTemplate(e, 0)),
          },
        ],
      },
      // Phase 2: Strength & Control
      {
        phase: 2,
        title: "Strength & Neuromuscular Control",
        goal: "Build tissue capacity and improve movement control to handle daily activities",
        weeklyFrequency: 4,
        painGuidance: [
          "Some muscle fatigue and mild discomfort is normal and expected",
          "Pain should stay below 3/10 during all exercises",
          "Progress to next level only when current exercises feel easy",
          "Allow 48 hours between strength sessions for same muscle groups",
        ],
        days: [
          {
            dayId: "p2-d1",
            title: "Foundation Strength A",
            estimatedMinutes: 25,
            exercises: [...mobilityExercises.slice(0, 1), ...strengthExercises.slice(0, 3)].map(e => createExerciseFromTemplate(e, 1)),
          },
          {
            dayId: "p2-d2",
            title: "Control Training",
            estimatedMinutes: 28,
            exercises: strengthExercises.slice(1, 5).map(e => createExerciseFromTemplate(e, 1)),
          },
          {
            dayId: "p2-d3",
            title: "Foundation Strength B",
            estimatedMinutes: 25,
            exercises: [...mobilityExercises.slice(0, 1), ...strengthExercises.slice(2, 5)].map(e => createExerciseFromTemplate(e, 1)),
          },
          {
            dayId: "p2-d4",
            title: "Stability Focus",
            estimatedMinutes: 30,
            exercises: strengthExercises.slice(0, 4).map(e => createExerciseFromTemplate(e, 1)),
          },
          {
            dayId: "p2-d5",
            title: "Progressive Loading",
            estimatedMinutes: 28,
            exercises: [...strengthExercises.slice(1, 4), ...mobilityExercises.slice(0, 1)].map(e => createExerciseFromTemplate(e, 1)),
          },
          {
            dayId: "p2-d6",
            title: "Movement Quality",
            estimatedMinutes: 25,
            exercises: strengthExercises.slice(0, 4).map(e => createExerciseFromTemplate(e, 1)),
          },
        ],
      },
      // Phase 3: Return to Sport
      {
        phase: 3,
        title: `Return to ${sport.charAt(0).toUpperCase() + sport.slice(1)}`,
        goal: `Build sport-specific capacity and confidence for full return to ${sport}`,
        weeklyFrequency: 5,
        painGuidance: [
          "Gradually increase intensity - no more than 10% per week",
          "Some muscle soreness after challenging workouts is normal",
          "Sharp pain or significant swelling means scale back intensity",
          "Full return when pain-free with all sport-specific movements",
        ],
        days: [
          {
            dayId: "p3-d1",
            title: "Power Development",
            estimatedMinutes: 35,
            exercises: [...strengthExercises.slice(0, 2), ...plyoExercises.slice(0, 2)].map(e => createExerciseFromTemplate(e, 2)),
          },
          {
            dayId: "p3-d2",
            title: "Sport Preparation",
            estimatedMinutes: 40,
            exercises: [...strengthExercises.slice(1, 3), ...plyoExercises.slice(0, 2)].map(e => createExerciseFromTemplate(e, 2)),
          },
          {
            dayId: "p3-d3",
            title: "Dynamic Movement",
            estimatedMinutes: 35,
            exercises: plyoExercises.length > 0 
              ? [...plyoExercises.slice(0, 3), ...strengthExercises.slice(0, 1)].map(e => createExerciseFromTemplate(e, 2))
              : strengthExercises.slice(0, 4).map(e => createExerciseFromTemplate(e, 2)),
          },
          {
            dayId: "p3-d4",
            title: "Performance Training",
            estimatedMinutes: 40,
            exercises: [...strengthExercises.slice(0, 2), ...plyoExercises.slice(0, 2)].map(e => createExerciseFromTemplate(e, 2)),
          },
          {
            dayId: "p3-d5",
            title: "Sport Integration",
            estimatedMinutes: 45,
            exercises: [...plyoExercises.slice(0, 2), ...strengthExercises.slice(0, 2)].map(e => createExerciseFromTemplate(e, 2)),
          },
          {
            dayId: "p3-d6",
            title: "Full Performance",
            estimatedMinutes: 40,
            exercises: plyoExercises.length >= 2
              ? [...plyoExercises.slice(0, 2), ...strengthExercises.slice(1, 3)].map(e => createExerciseFromTemplate(e, 2))
              : strengthExercises.slice(0, 4).map(e => createExerciseFromTemplate(e, 2)),
          },
        ],
      },
    ],
  };
}

