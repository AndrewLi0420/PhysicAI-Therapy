import { z } from "zod";

/**
 * Body location schema for injury assessment
 */
export const BodyLocationSchema = z.enum([
  "knee",
  "ankle",
  "shoulder",
  "back",
  "hip",
  "wrist",
]);
export type BodyLocation = z.infer<typeof BodyLocationSchema>;

/**
 * Injury mechanism - how the injury occurred
 */
export const MechanismSchema = z.enum([
  "overuse",
  "acute",
  "impact",
  "gradual",
]);
export type Mechanism = z.infer<typeof MechanismSchema>;

/**
 * Pain quality descriptors
 */
export const PainQualitySchema = z.enum([
  "sharp",
  "dull",
  "burning",
  "aching",
  "throbbing",
  "stabbing",
]);
export type PainQuality = z.infer<typeof PainQualitySchema>;

/**
 * Pain timing - when pain occurs
 */
export const PainTimingSchema = z.enum([
  "constant",
  "intermittent",
  "activity_only",
  "morning",
  "night",
  "after_rest",
]);
export type PainTiming = z.infer<typeof PainTimingSchema>;

/**
 * Sport context
 */
export const SportSchema = z.enum([
  "running",
  "volleyball",
  "lifting",
  "basketball",
  "soccer",
  "tennis",
  "swimming",
  "cycling",
  "crossfit",
  "other",
]);
export type Sport = z.infer<typeof SportSchema>;

/**
 * Functional test result
 */
export const TestResultSchema = z.object({
  testName: z.string(),
  painLevel: z.number().min(0).max(10),
  painLocation: z.string().optional(),
  completed: z.boolean(),
});
export type TestResult = z.infer<typeof TestResultSchema>;

/**
 * Red flag indicators - serious symptoms requiring medical attention
 */
export const RedFlagsSchema = z.object({
  numbnessTingling: z.boolean().default(false),
  instabilityGivingWay: z.boolean().default(false),
  unableToBearWeight: z.boolean().default(false),
  fever: z.boolean().default(false),
  nightPain: z.boolean().default(false),
  bowelBladderChanges: z.boolean().default(false),
  significantSwelling: z.boolean().default(false),
  deformity: z.boolean().default(false),
});
export type RedFlags = z.infer<typeof RedFlagsSchema>;

/**
 * Complete assessment findings from the wizard
 */
export const AssessmentFindingsSchema = z.object({
  id: z.string(),
  createdAt: z.string(),
  location: BodyLocationSchema,
  mechanism: MechanismSchema,
  painScale: z.number().min(0).max(10),
  painQuality: PainQualitySchema,
  timing: PainTimingSchema,
  tests: z.array(TestResultSchema),
  sport: SportSchema,
  redFlags: RedFlagsSchema,
  notes: z.string().optional(),
  durationDays: z.number().optional(),
  aggravatingFactors: z.array(z.string()).optional(),
  easingFactors: z.array(z.string()).optional(),
});
export type AssessmentFindings = z.infer<typeof AssessmentFindingsSchema>;

/**
 * Assessment step types for the wizard
 */
export const StepTypeSchema = z.enum([
  "single_choice",
  "multiple_choice",
  "pain_slider",
  "movement_test",
  "yes_no_where",
  "red_flags",
  "sport_select",
  "notes",
]);
export type StepType = z.infer<typeof StepTypeSchema>;

/**
 * Individual assessment step configuration
 */
export const AssessmentStepSchema = z.object({
  id: z.string(),
  type: StepTypeSchema,
  title: z.string(),
  description: z.string().optional(),
  required: z.boolean().default(true),
  options: z.array(z.object({
    value: z.string(),
    label: z.string(),
    icon: z.string().optional(),
    description: z.string().optional(),
  })).optional(),
  movementInstructions: z.string().optional(),
  imageUrl: z.string().optional(),
});
export type AssessmentStep = z.infer<typeof AssessmentStepSchema>;

/**
 * Assessment wizard state
 */
export const WizardStateSchema = z.object({
  currentStep: z.number(),
  totalSteps: z.number(),
  findings: AssessmentFindingsSchema.partial(),
  completed: z.boolean().default(false),
});
export type WizardState = z.infer<typeof WizardStateSchema>;

