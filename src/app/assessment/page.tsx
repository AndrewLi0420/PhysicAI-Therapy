"use client";

import React, { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AppShell, DisclaimerBanner } from "@/components/layout";
import {
  StepWizard,
  QuestionCard,
  SportSelector,
  PainSlider,
  MovementCard,
  RedFlagsChecker,
  NotesInput
} from "@/components/assessment";
import { useAssessmentStore, selectCanProceed } from "@/lib/store";
import { assessmentSteps, getMovementTests } from "@/lib/data/assessment-steps";
import { ruleBasedNarrowing } from "@/lib/diagnosis";
import { runDiagnosis } from "@/lib/diagnosis/ai-rank";
import { Loader2 } from "lucide-react";

/**
 * Assessment Page - Multi-step wizard for injury assessment
 * Guides users through structured questions and movement tests
 */
export default function AssessmentPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);
  const [hasCheckedState, setHasCheckedState] = React.useState(false);

  // Store state and actions
  const {
    currentStep,
    totalSteps,
    findings,
    isComplete,
    setStep,
    nextStep,
    prevStep,
    setLocation,
    setMechanism,
    setPainScale,
    setPainQuality,
    setTiming,
    setSport,
    addTestResult,
    setRedFlags,
    setNotes,
    completeAssessment,
    setDiagnosisResult,
    resetAssessment,
  } = useAssessmentStore();

  const canProceed = useAssessmentStore(selectCanProceed);

  // Get movement tests for selected location
  const movementTests = useMemo(() => {
    if (findings.location) {
      return getMovementTests(findings.location);
    }
    return [];
  }, [findings.location]);

  // Handle assessment completion
  const handleComplete = async () => {
    setIsLoading(true);

    try {
      // Finalize findings
      const finalFindings = completeAssessment();

      // Run rule-based narrowing
      const candidates = ruleBasedNarrowing(finalFindings);

      // Get AI diagnosis
      const result = await runDiagnosis(finalFindings, candidates);

      // Store results
      setDiagnosisResult(result);

      // Navigate to results
      router.push("/results");
    } catch (error) {
      console.error("Assessment completion error:", error);
      // Still navigate - results page will handle missing data
      router.push("/results");
    } finally {
      setIsLoading(false);
    }
  };

  // Reset assessment if in invalid state (e.g., persisted state from previous session)
  // This runs once on mount to catch corrupted localStorage state
  useEffect(() => {
    if (hasCheckedState) return; // Only check once
    setHasCheckedState(true);

    // If assessment is complete, don't reset
    if (isComplete) return;

    // Aggressive reset: If we're on step 6+ (movement tests or later) without proper progression,
    // this is likely stale state - reset everything
    if (currentStep >= 6) {
      // Check if we have all required fields for steps 0-5
      const hasAllRequiredFields =
        findings.location &&
        findings.mechanism &&
        findings.painScale !== undefined &&
        findings.painQuality &&
        findings.timing &&
        findings.sport;

      // If we're on step 6+ but missing required fields, this is corrupted state
      if (!hasAllRequiredFields) {
        console.log("Detected invalid state on step 6+, clearing localStorage and resetting...");
        try {
          // Clear localStorage to fix persist errors
          localStorage.removeItem("physicai-therapy-store");
          // Also clear any IndexedDB that might be used by persist
          if (typeof indexedDB !== 'undefined') {
            indexedDB.databases().then(dbs => {
              dbs.forEach(db => {
                if (db.name?.includes('physicai')) {
                  indexedDB.deleteDatabase(db.name);
                }
              });
            }).catch(() => { });
          }
        } catch (e) {
          console.warn("Could not clear storage:", e);
        }
        // Reset immediately
        resetAssessment();
        return;
      }
    }

    // Check if we're on a step that requires earlier data that's missing
    const requiredFields = [
      { step: 0, field: 'location' },
      { step: 1, field: 'mechanism' },
      { step: 2, field: 'painScale' },
      { step: 3, field: 'painQuality' },
      { step: 4, field: 'timing' },
      { step: 5, field: 'sport' },
    ];

    // If we're past a step but missing its required field, reset
    for (const { step, field } of requiredFields) {
      if (currentStep > step) {
        if (field === 'painScale' ? findings[field] === undefined : !findings[field as keyof typeof findings]) {
          console.log(`Missing required field ${field} for step ${step}, clearing and resetting...`);
          try {
            localStorage.removeItem("physicai-therapy-store");
          } catch (e) {
            console.warn("Could not clear localStorage:", e);
          }
          resetAssessment();
          return;
        }
      }
    }

    // Fallback: just reset step if no location and not on first step
    if (currentStep > 0 && !findings.location) {
      setStep(0);
    }
  }, [hasCheckedState, currentStep, findings, isComplete, resetAssessment, setStep]);

  // Render step content based on current step
  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <QuestionCard
            title={assessmentSteps[0].title}
            description={assessmentSteps[0].description}
            options={assessmentSteps[0].options || []}
            value={findings.location}
            onChange={(val) => setLocation(val as "knee" | "ankle" | "shoulder" | "back" | "hip" | "wrist")}
          />
        );

      case 1:
        return (
          <QuestionCard
            title={assessmentSteps[1].title}
            description={assessmentSteps[1].description}
            options={assessmentSteps[1].options || []}
            value={findings.mechanism}
            onChange={(val) => setMechanism(val as "overuse" | "acute" | "impact" | "gradual")}
          />
        );

      case 2:
        return (
          <PainSlider
            title={assessmentSteps[2].title}
            description={assessmentSteps[2].description}
            value={findings.painScale ?? 5}
            onChange={setPainScale}
          />
        );

      case 3:
        return (
          <QuestionCard
            title={assessmentSteps[3].title}
            description={assessmentSteps[3].description}
            options={assessmentSteps[3].options || []}
            value={findings.painQuality}
            onChange={(val) => setPainQuality(val as "sharp" | "dull" | "burning" | "aching" | "throbbing" | "stabbing")}
          />
        );

      case 4:
        return (
          <QuestionCard
            title={assessmentSteps[4].title}
            description={assessmentSteps[4].description}
            options={assessmentSteps[4].options || []}
            value={findings.timing}
            onChange={(val) => setTiming(val as "constant" | "intermittent" | "activity_only" | "morning" | "night" | "after_rest")}
          />
        );

      case 5:
        return (
          <SportSelector
            title={assessmentSteps[5].title}
            description={assessmentSteps[5].description}
            options={assessmentSteps[5].options || []}
            value={findings.sport}
            onChange={(val) => setSport(val as "running" | "volleyball" | "lifting" | "basketball" | "soccer" | "tennis" | "swimming" | "cycling" | "crossfit" | "other")}
          />
        );

      case 6:
        return (
          <MovementCard
            title="Movement Tests"
            description={`Let's check how ${findings.location} responds to specific movements`}
            tests={movementTests}
            onComplete={(results) => {
              // Only add results that aren't already saved (avoid duplicates)
              const existingTestNames = new Set((findings.tests || []).map(t => t.testName));
              const newResults = results.filter(r => !existingTestNames.has(r.testName));
              newResults.forEach(addTestResult);
              nextStep();
            }}
            existingResults={findings.tests}
          />
        );

      case 7:
        return (
          <RedFlagsChecker
            title={assessmentSteps[7].title}
            description={assessmentSteps[7].description}
            value={findings.redFlags || {}}
            onChange={setRedFlags}
          />
        );

      case 8:
        return (
          <NotesInput
            title={assessmentSteps[8].title}
            description={assessmentSteps[8].description}
            value={findings.notes || ""}
            onChange={setNotes}
          />
        );

      default:
        return null;
    }
  };

  // Check if this is the movement test step (needs different handling)
  const isMovementTestStep = currentStep === 6;

  return (
    <AppShell
      showTopBar={true}
      topBarTitle="Assessment"
      showBackButton={true}
      showBottomNav={false}
      className="flex flex-col h-screen"
    >
      {/* Persistent Disclaimer */}
      <div className="px-4 pt-2">
        <DisclaimerBanner variant="info" />
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-white/90 backdrop-blur-sm flex items-center justify-center"
        >
          <div className="text-center">
            <Loader2 className="h-10 w-10 animate-spin text-emerald-500 mx-auto" />
            <p className="mt-4 font-semibold text-slate-900">Analyzing your assessment...</p>
            <p className="mt-1 text-sm text-slate-500">This may take a moment</p>
          </div>
        </motion.div>
      )}

      {/* Step Wizard */}
      <div className="flex-1 overflow-hidden">
        {isMovementTestStep ? (
          // Movement tests handle their own navigation
          <div className="h-full flex flex-col">
            <div className="sticky top-16 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-4 py-3">
              <div className="max-w-lg mx-auto">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-600">
                    Step {currentStep + 1} of {totalSteps}
                  </span>
                  <span className="text-sm font-semibold text-emerald-600">
                    {Math.round((currentStep / (totalSteps - 1)) * 100)}%
                  </span>
                </div>
                <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
                    style={{ width: `${(currentStep / (totalSteps - 1)) * 100}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="flex-1 px-4 py-6 overflow-y-auto">
              <div className="max-w-lg mx-auto">
                {renderStepContent()}
              </div>
            </div>
          </div>
        ) : (
          <StepWizard
            currentStep={currentStep}
            totalSteps={totalSteps}
            onNext={nextStep}
            onBack={prevStep}
            canProceed={canProceed}
            isLastStep={currentStep === totalSteps - 1}
            onComplete={handleComplete}
          >
            {renderStepContent()}
          </StepWizard>
        )}
      </div>
    </AppShell>
  );
}

