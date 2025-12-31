"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Calendar, 
  Target, 
  Clock, 
  ChevronRight,
  Activity,
  TrendingUp 
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent, Badge, Progress } from "@/components/ui";
import { cn } from "@/lib/utils";
import { RecoveryPlan, WorkoutCompletion } from "@/lib/models";

interface PlanOverviewProps {
  plan: RecoveryPlan;
  completions: WorkoutCompletion[];
  currentPhase: number;
}

/**
 * PlanOverview - Recovery plan dashboard with phases and progress
 */
export function PlanOverview({
  plan,
  completions,
  currentPhase,
}: PlanOverviewProps) {
  // Calculate overall progress
  const totalWorkouts = plan.phases.reduce(
    (sum, phase) => sum + phase.days.length,
    0
  );
  const completedWorkouts = completions.length;
  const progressPercent = Math.round((completedWorkouts / totalWorkouts) * 100);

  return (
    <div className="space-y-6">
      {/* Plan Header */}
      <div className="space-y-2">
        <Badge variant="secondary" className="mb-2">
          {plan.sport.charAt(0).toUpperCase() + plan.sport.slice(1)} Recovery
        </Badge>
        <h2 className="text-2xl font-bold text-slate-900">
          {plan.selectedInjury.injuryName}
        </h2>
        <p className="text-slate-500">
          Personalized recovery plan • {plan.phases.length} phases
        </p>
      </div>

      {/* Progress Card */}
      <Card className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-emerald-100 text-sm">Overall Progress</p>
              <p className="text-3xl font-bold">{progressPercent}%</p>
            </div>
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
              <TrendingUp className="h-8 w-8" />
            </div>
          </div>
          <Progress 
            value={progressPercent} 
            className="h-2 bg-white/20 [&>div]:bg-white" 
          />
          <div className="flex justify-between mt-2 text-sm text-emerald-100">
            <span>{completedWorkouts} completed</span>
            <span>{totalWorkouts - completedWorkouts} remaining</span>
          </div>
        </CardContent>
      </Card>

      {/* Phases */}
      <div className="space-y-4">
        <h3 className="font-semibold text-slate-700">Recovery Phases</h3>
        
        {plan.phases.map((phase, index) => {
          const phaseCompletions = phase.days.filter(
            (day) => completions.some((c) => c.dayId === day.dayId)
          ).length;
          const isCurrentPhase = currentPhase === phase.phase;
          const isCompleted = phaseCompletions === phase.days.length;
          const isLocked = phase.phase > currentPhase;

          return (
            <PhaseCard
              key={phase.phase}
              phase={phase}
              completedDays={phaseCompletions}
              totalDays={phase.days.length}
              isCurrentPhase={isCurrentPhase}
              isCompleted={isCompleted}
              isLocked={isLocked}
              index={index}
            />
          );
        })}
      </div>
    </div>
  );
}

/**
 * PhaseCard - Individual recovery phase display
 */
interface PhaseCardProps {
  phase: RecoveryPlan["phases"][0];
  completedDays: number;
  totalDays: number;
  isCurrentPhase: boolean;
  isCompleted: boolean;
  isLocked: boolean;
  index: number;
}

function PhaseCard({
  phase,
  completedDays,
  totalDays,
  isCurrentPhase,
  isCompleted,
  isLocked,
  index,
}: PhaseCardProps) {
  const phaseColors = [
    { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700", accent: "bg-blue-500" },
    { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", accent: "bg-amber-500" },
    { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700", accent: "bg-emerald-500" },
  ];
  const colors = phaseColors[index] || phaseColors[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card
        className={cn(
          "transition-all duration-200",
          isCurrentPhase && "ring-2 ring-emerald-500 shadow-lg",
          isLocked && "opacity-60"
        )}
      >
        <CardContent className="p-5">
          <div className="flex items-start gap-4">
            {/* Phase Number */}
            <div
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold",
                isCompleted 
                  ? "bg-emerald-500 text-white" 
                  : colors.bg + " " + colors.text
              )}
            >
              {isCompleted ? "✓" : phase.phase}
            </div>

            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-semibold text-slate-900">{phase.title}</h4>
                  <p className="text-sm text-slate-500">{phase.goal}</p>
                </div>
                {isCurrentPhase && (
                  <Badge variant="default" className="shrink-0">
                    Current
                  </Badge>
                )}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{phase.days.length} workouts</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{phase.weeklyFrequency}x/week</span>
                </div>
              </div>

              {/* Progress */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Progress</span>
                  <span className="font-medium text-slate-700">
                    {completedDays}/{totalDays}
                  </span>
                </div>
                <Progress 
                  value={(completedDays / totalDays) * 100} 
                  className="h-1.5"
                />
              </div>
            </div>
          </div>

          {/* Workout Days (if current phase) */}
          {isCurrentPhase && (
            <div className="mt-4 pt-4 border-t border-slate-100">
              <div className="grid gap-2">
                {phase.days.slice(0, 3).map((day) => (
                  <Link
                    key={day.dayId}
                    href={`/plan/day/${day.dayId}`}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-xl",
                      "bg-slate-50 hover:bg-slate-100 transition-colors"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Activity className="h-4 w-4 text-emerald-500" />
                      <div>
                        <p className="font-medium text-sm text-slate-900">
                          {day.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          {day.estimatedMinutes} min • {day.exercises.length} exercises
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  </Link>
                ))}
                {phase.days.length > 3 && (
                  <p className="text-xs text-slate-400 text-center pt-1">
                    +{phase.days.length - 3} more workouts
                  </p>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

