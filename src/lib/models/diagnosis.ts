import { z } from "zod";
import { BodyLocationSchema, MechanismSchema, PainQualitySchema, SportSchema } from "./assessment";

/**
 * Injury definition for the knowledge base
 */
export const InjurySchema = z.object({
  id: z.string(),
  name: z.string(),
  location: BodyLocationSchema,
  typicalMechanisms: z.array(MechanismSchema),
  hallmarkSymptoms: z.array(z.string()),
  aggravatingTests: z.array(z.string()),
  redFlags: z.array(z.string()),
  commonInSports: z.array(SportSchema),
  differentialNotes: z.string(),
  painQualities: z.array(PainQualitySchema).optional(),
  typicalPainRange: z.object({
    min: z.number(),
    max: z.number(),
  }).optional(),
  recoveryTimeWeeks: z.object({
    min: z.number(),
    max: z.number(),
  }).optional(),
});
export type Injury = z.infer<typeof InjurySchema>;

/**
 * Candidate injury with scoring from rule-based narrowing
 */
export const CandidateInjurySchema = z.object({
  injuryId: z.string(),
  injuryName: z.string(),
  score: z.number(),
  matchedFactors: z.array(z.string()),
  location: BodyLocationSchema,
});
export type CandidateInjury = z.infer<typeof CandidateInjurySchema>;

/**
 * Confidence level for AI diagnosis
 */
export const ConfidenceLevelSchema = z.enum(["low", "medium", "high"]);
export type ConfidenceLevel = z.infer<typeof ConfidenceLevelSchema>;

/**
 * Single ranked injury result from AI
 */
export const RankedInjurySchema = z.object({
  injuryId: z.string(),
  injuryName: z.string(),
  confidence: ConfidenceLevelSchema,
  why: z.array(z.string()),
  whatToDoNext: z.array(z.string()),
  redFlags: z.array(z.string()),
});
export type RankedInjury = z.infer<typeof RankedInjurySchema>;

/**
 * Complete AI diagnosis result
 */
export const AiDiagnosisResultSchema = z.object({
  ranked: z.array(RankedInjurySchema).min(1).max(3),
  overallDisclaimer: z.string(),
  seekCareNow: z.boolean(),
});
export type AiDiagnosisResult = z.infer<typeof AiDiagnosisResultSchema>;

/**
 * Request payload for diagnosis API
 */
export const DiagnoseRequestSchema = z.object({
  findings: z.any(), // AssessmentFindings
  candidates: z.array(CandidateInjurySchema),
});
export type DiagnoseRequest = z.infer<typeof DiagnoseRequestSchema>;

