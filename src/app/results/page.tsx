"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2, AlertTriangle, RotateCcw } from "lucide-react";
import { AppShell, DisclaimerBanner, CompactDisclaimer } from "@/components/layout";
import { ResultCards } from "@/components/results";
import { Button, Card, CardContent } from "@/components/ui";
import { useAssessmentStore } from "@/lib/store";
import { generatePlan } from "@/lib/plan";

/**
 * Results Page - Displays diagnosis results with ranked conditions
 * Shows confidence levels, explanations, and path to recovery plan
 */
export default function ResultsPage() {
  const router = useRouter();
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  
  const {
    findings,
    diagnosisResult,
    selectedInjuryIndex,
    selectInjury,
    setPlan,
    resetAssessment,
  } = useAssessmentStore();

  // Redirect if no diagnosis result
  useEffect(() => {
    if (!diagnosisResult) {
      router.push("/assessment");
    }
  }, [diagnosisResult, router]);

  // Handle plan generation
  const handleCreatePlan = async () => {
    if (!diagnosisResult || !findings.location) return;
    
    setIsGeneratingPlan(true);
    
    try {
      const selectedInjury = diagnosisResult.ranked[selectedInjuryIndex];
      
      const plan = await generatePlan(
        findings as Parameters<typeof generatePlan>[0],
        {
          injuryId: selectedInjury.injuryId,
          injuryName: selectedInjury.injuryName,
        },
        findings.sport || "other"
      );
      
      setPlan(plan);
      router.push("/plan");
    } catch (error) {
      console.error("Plan generation error:", error);
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  // Handle starting over
  const handleStartOver = () => {
    resetAssessment();
    router.push("/assessment");
  };

  // Loading state while redirecting
  if (!diagnosisResult) {
    return (
      <AppShell showBottomNav={false}>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell
      showTopBar={true}
      topBarTitle="Your Results"
      showBackButton={true}
      onBack={() => router.push("/assessment")}
      showBottomNav={false}
    >
      <div className="px-4 py-6 max-w-2xl mx-auto space-y-6">
        {/* Disclaimer Banner */}
        <DisclaimerBanner
          variant={diagnosisResult.seekCareNow ? "urgent" : "warning"}
        />

        {/* Results Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-2"
        >
          <h1 className="text-2xl font-bold text-slate-900">
            Assessment Complete
          </h1>
          <p className="text-slate-500">
            Based on your responses, here are the most likely conditions
          </p>
        </motion.div>

        {/* Result Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <ResultCards
            result={diagnosisResult}
            selectedIndex={selectedInjuryIndex}
            onSelect={selectInjury}
            onCreatePlan={handleCreatePlan}
          />
        </motion.div>

        {/* Loading Overlay for Plan Generation */}
        {isGeneratingPlan && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-white/90 backdrop-blur-sm flex items-center justify-center"
          >
            <div className="text-center">
              <Loader2 className="h-10 w-10 animate-spin text-emerald-500 mx-auto" />
              <p className="mt-4 font-semibold text-slate-900">
                Generating your recovery plan...
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Personalizing exercises for your condition
              </p>
            </div>
          </motion.div>
        )}

        {/* Start Over Option */}
        <Card className="border-slate-200/60">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-900">Not quite right?</p>
              <p className="text-sm text-slate-500">
                Retake the assessment with different responses
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleStartOver}
              className="gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Start Over
            </Button>
          </CardContent>
        </Card>

        {/* Bottom Disclaimer */}
        <CompactDisclaimer className="pt-4" />
      </div>
    </AppShell>
  );
}

