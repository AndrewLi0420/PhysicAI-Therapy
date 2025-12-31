"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2, Plus, Calendar } from "lucide-react";
import { AppShell, CompactDisclaimer } from "@/components/layout";
import { PlanOverview } from "@/components/plan";
import { Button, Card, CardContent } from "@/components/ui";
import { useShallow } from "zustand/shallow";
import { useAssessmentStore, selectWorkoutStats } from "@/lib/store";

/**
 * Plan Page - Recovery plan overview with phases and progress tracking
 */
export default function PlanPage() {
  const router = useRouter();

  const { plan, completions } = useAssessmentStore();
  const stats = useAssessmentStore(useShallow(selectWorkoutStats));

  // Redirect if no plan exists
  useEffect(() => {
    if (!plan) {
      router.push("/assessment");
    }
  }, [plan, router]);

  // Loading state
  if (!plan) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
        </div>
      </AppShell>
    );
  }

  // Find next workout
  const getNextWorkout = () => {
    for (const phase of plan.phases) {
      for (const day of phase.days) {
        if (!completions.some((c) => c.dayId === day.dayId)) {
          return { phase: phase.phase, day };
        }
      }
    }
    return null;
  };

  const nextWorkout = getNextWorkout();

  return (
    <AppShell
      showTopBar={true}
      topBarTitle="Recovery Plan"
      showBottomNav={true}
    >
      <div className="px-4 py-6 max-w-2xl mx-auto space-y-6">
        {/* Quick Start Card */}
        {nextWorkout && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0 shadow-xl shadow-emerald-500/20">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-emerald-100 text-sm">Next Workout</p>
                    <h3 className="text-xl font-bold mt-1">
                      {nextWorkout.day.title}
                    </h3>
                    <p className="text-emerald-100 text-sm mt-1">
                      Phase {nextWorkout.phase} • {nextWorkout.day.estimatedMinutes} min • {nextWorkout.day.exercises.length} exercises
                    </p>
                  </div>
                  <Button
                    variant="secondary"
                    className="bg-white text-emerald-700 hover:bg-emerald-50"
                    onClick={() => router.push(`/plan/day/${nextWorkout.day.dayId}`)}
                  >
                    Start
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Plan Complete Message */}
        {!nextWorkout && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0">
              <CardContent className="p-5 text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-white/20 flex items-center justify-center mb-4">
                  <Calendar className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold">Plan Complete!</h3>
                <p className="text-emerald-100 mt-2">
                  Congratulations! You&apos;ve completed all workouts in your recovery plan.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Plan Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <PlanOverview
            plan={plan}
            completions={completions}
            currentPhase={stats.currentPhase}
          />
        </motion.div>

        {/* Disclaimer */}
        <CompactDisclaimer className="pt-4" />
      </div>
    </AppShell>
  );
}

