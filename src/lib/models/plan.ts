import { z } from "zod";

/**
 * Exercise definition for the exercise library
 */
export const ExerciseTemplateSchema = z.object({
  id: z.string(),
  name: z.string(),
  regionTags: z.array(z.string()),
  goalTags: z.array(z.enum(["mobility", "strength", "control", "plyo", "endurance"])),
  equipment: z.array(z.string()),
  cues: z.array(z.string()),
  setsRepsTempoRest: z.object({
    sets: z.number(),
    reps: z.string(),
    tempo: z.string(),
    restSeconds: z.number(),
  }),
  progressionRule: z.string(),
  regressionRule: z.string(),
  videoPlaceholderUrl: z.string(),
});
export type ExerciseTemplate = z.infer<typeof ExerciseTemplateSchema>;

/**
 * Exercise instance in a workout day
 */
export const PlanExerciseSchema = z.object({
  exerciseId: z.string(),
  name: z.string(),
  sets: z.number(),
  reps: z.string(),
  tempo: z.string(),
  restSeconds: z.number(),
  cues: z.array(z.string()),
  videoPlaceholderUrl: z.string(),
  progressionRule: z.string(),
});
export type PlanExercise = z.infer<typeof PlanExerciseSchema>;

/**
 * Single workout day in the recovery plan
 */
export const WorkoutDaySchema = z.object({
  dayId: z.string(),
  title: z.string(),
  estimatedMinutes: z.number(),
  exercises: z.array(PlanExerciseSchema),
});
export type WorkoutDay = z.infer<typeof WorkoutDaySchema>;

/**
 * Recovery phase (1-3)
 */
export const RecoveryPhaseSchema = z.object({
  phase: z.number().min(1).max(3),
  title: z.string(),
  goal: z.string(),
  weeklyFrequency: z.number().min(1).max(7),
  painGuidance: z.array(z.string()),
  days: z.array(WorkoutDaySchema),
});
export type RecoveryPhase = z.infer<typeof RecoveryPhaseSchema>;

/**
 * Complete recovery plan
 */
export const RecoveryPlanSchema = z.object({
  planId: z.string(),
  selectedInjury: z.object({
    injuryId: z.string(),
    injuryName: z.string(),
  }),
  sport: z.string(),
  phases: z.array(RecoveryPhaseSchema),
  createdAt: z.string().optional(),
});
export type RecoveryPlan = z.infer<typeof RecoveryPlanSchema>;

/**
 * Request payload for plan generation API
 */
export const PlanRequestSchema = z.object({
  findings: z.any(), // AssessmentFindings
  selectedInjury: z.object({
    injuryId: z.string(),
    injuryName: z.string(),
  }),
  sport: z.string(),
});
export type PlanRequest = z.infer<typeof PlanRequestSchema>;

/**
 * Workout completion tracking
 */
export const WorkoutCompletionSchema = z.object({
  dayId: z.string(),
  completedAt: z.string(),
  exercisesCompleted: z.array(z.string()), // exercise IDs
  notes: z.string().optional(),
  postSessionPain: z.number().min(0).max(10).optional(),
  rating: z.number().min(1).max(5).optional(),
});
export type WorkoutCompletion = z.infer<typeof WorkoutCompletionSchema>;

/**
 * User progress tracking
 */
export const UserProgressSchema = z.object({
  planId: z.string(),
  currentPhase: z.number(),
  currentDay: z.string(),
  completions: z.array(WorkoutCompletionSchema),
  totalWorkoutsCompleted: z.number(),
  streakDays: z.number(),
  lastWorkoutDate: z.string().optional(),
});
export type UserProgress = z.infer<typeof UserProgressSchema>;

