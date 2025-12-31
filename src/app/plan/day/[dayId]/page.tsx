"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { AppShell, DisclaimerBanner } from "@/components/layout";
import { ExerciseCard, RestTimer, SessionNotes } from "@/components/plan";
import { Card, CardContent, Badge, Progress } from "@/components/ui";
import { useAssessmentStore } from "@/lib/store";
import { WorkoutDay, PlanExercise } from "@/lib/models";

/**
 * Workout Day Page - Individual workout session with exercises
 * Features checkboxes, rest timer, and session notes
 */
export default function WorkoutDayPage() {
  const router = useRouter();
  const params = useParams();
  const dayId = params.dayId as string;
  
  const [restTimerOpen, setRestTimerOpen] = useState(false);
  const [restSeconds, setRestSeconds] = useState(45);
  const [showCompletion, setShowCompletion] = useState(false);
  
  const {
    plan,
    completions,
    completeExercise,
    completeWorkout,
    getCompletionForDay,
  } = useAssessmentStore();

  // Find the workout day
  const workoutDay = useMemo((): WorkoutDay | null => {
    if (!plan) return null;
    
    for (const phase of plan.phases) {
      const day = phase.days.find((d) => d.dayId === dayId);
      if (day) return day;
    }
    return null;
  }, [plan, dayId]);

  // Get current completion status
  const completion = getCompletionForDay(dayId);
  const completedExercises = completion?.exercisesCompleted || [];

  // Calculate progress
  const totalExercises = workoutDay?.exercises.length || 0;
  const completedCount = completedExercises.length;
  const progressPercent = totalExercises > 0 
    ? Math.round((completedCount / totalExercises) * 100) 
    : 0;

  // Check if all exercises are done
  const allExercisesComplete = completedCount === totalExercises && totalExercises > 0;

  // Show completion form when all exercises done
  useEffect(() => {
    if (allExercisesComplete && !completion?.notes) {
      setShowCompletion(true);
    }
  }, [allExercisesComplete, completion?.notes]);

  // Redirect if no plan or day not found
  useEffect(() => {
    if (!plan || (plan && !workoutDay)) {
      router.push("/plan");
    }
  }, [plan, workoutDay, router]);

  // Handle exercise completion
  const handleExerciseComplete = (exerciseId: string) => {
    if (!completedExercises.includes(exerciseId)) {
      completeExercise(dayId, exerciseId);
    }
  };

  // Handle starting rest timer
  const handleStartRest = (seconds: number) => {
    setRestSeconds(seconds);
    setRestTimerOpen(true);
  };

  // Handle workout completion
  const handleWorkoutComplete = (data: {
    notes: string;
    painLevel: number;
    rating?: number;
  }) => {
    completeWorkout(dayId, data.notes, data.painLevel);
    
    // Navigate back to plan after a delay
    setTimeout(() => {
      router.push("/plan");
    }, 2000);
  };

  // Loading state
  if (!plan || !workoutDay) {
    return (
      <AppShell showBottomNav={false}>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
        </div>
      </AppShell>
    );
  }

  // Find which phase this day belongs to
  const currentPhase = plan.phases.find((p) => 
    p.days.some((d) => d.dayId === dayId)
  );

  return (
    <AppShell
      showTopBar={true}
      topBarTitle={workoutDay.title}
      showBackButton={true}
      onBack={() => router.push("/plan")}
      showBottomNav={false}
    >
      <div className="px-4 py-6 max-w-2xl mx-auto space-y-6">
        {/* Workout Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="bg-gradient-to-br from-slate-50 to-white">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-3">
                {currentPhase && (
                  <Badge variant="secondary">
                    Phase {currentPhase.phase}
                  </Badge>
                )}
                <div className="flex items-center gap-1 text-slate-500 text-sm">
                  <Clock className="h-4 w-4" />
                  {workoutDay.estimatedMinutes} min
                </div>
              </div>
              
              <h1 className="text-xl font-bold text-slate-900">
                {workoutDay.title}
              </h1>
              
              <p className="text-slate-500 text-sm mt-1">
                {totalExercises} exercises
              </p>

              {/* Progress Bar */}
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Progress</span>
                  <span className="font-semibold text-slate-900">
                    {completedCount}/{totalExercises}
                  </span>
                </div>
                <Progress value={progressPercent} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Pain Guidance */}
        {currentPhase && currentPhase.painGuidance.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            <Card className="border-amber-200 bg-amber-50/50">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-amber-800 text-sm">
                      Pain Guidance
                    </p>
                    <ul className="mt-1 space-y-1">
                      {currentPhase.painGuidance.slice(0, 2).map((guidance, i) => (
                        <li key={i} className="text-xs text-amber-700">
                          • {guidance}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Exercise List */}
        <div className="space-y-3">
          <h2 className="font-semibold text-slate-700">Exercises</h2>
          
          {workoutDay.exercises.map((exercise, index) => (
            <ExerciseCard
              key={exercise.exerciseId}
              exercise={exercise}
              index={index}
              isCompleted={completedExercises.includes(exercise.exerciseId)}
              onComplete={() => handleExerciseComplete(exercise.exerciseId)}
              onStartRest={() => handleStartRest(exercise.restSeconds)}
            />
          ))}
        </div>

        {/* Completion Section */}
        {showCompletion && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <SessionNotes
              onComplete={handleWorkoutComplete}
              defaultNotes=""
              defaultPainLevel={0}
            />
          </motion.div>
        )}

        {/* Already completed message */}
        {completion?.notes && (
          <Card className="border-emerald-200 bg-emerald-50/50">
            <CardContent className="p-5 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-3">
                <CheckCircle className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-emerald-800">
                Workout Completed!
              </h3>
              {completion.postSessionPain !== undefined && (
                <p className="text-sm text-emerald-600 mt-1">
                  Post-session pain: {completion.postSessionPain}/10
                </p>
              )}
              {completion.notes && (
                <p className="text-sm text-emerald-700 mt-2 italic">
                  &quot;{completion.notes}&quot;
                </p>
              )}
            </CardContent>
          </Card>
        )}

        {/* Rest Timer Modal */}
        <RestTimer
          initialSeconds={restSeconds}
          isOpen={restTimerOpen}
          onClose={() => setRestTimerOpen(false)}
        />

        {/* Disclaimer */}
        <DisclaimerBanner variant="info" className="mt-6" />
      </div>
    </AppShell>
  );
}

