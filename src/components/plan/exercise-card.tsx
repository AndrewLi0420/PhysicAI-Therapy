"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronDown, 
  Play, 
  CheckCircle,
  Clock,
  Dumbbell,
  Info,
  TrendingUp 
} from "lucide-react";
import { Card, CardContent, Checkbox, Badge } from "@/components/ui";
import { cn } from "@/lib/utils";
import { PlanExercise } from "@/lib/models";

interface ExerciseCardProps {
  exercise: PlanExercise;
  index: number;
  isCompleted: boolean;
  onComplete: () => void;
  onStartRest?: () => void;
}

/**
 * ExerciseCard - Individual exercise in a workout with expandable details
 */
export function ExerciseCard({
  exercise,
  index,
  isCompleted,
  onComplete,
  onStartRest,
}: ExerciseCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card
        className={cn(
          "transition-all duration-200 overflow-hidden",
          isCompleted && "bg-emerald-50/50 border-emerald-200"
        )}
      >
        <CardContent className="p-0">
          {/* Main Row */}
          <div
            className={cn(
              "p-4 flex items-center gap-4 cursor-pointer",
              "hover:bg-slate-50/50 transition-colors"
            )}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {/* Checkbox */}
            <div onClick={(e) => e.stopPropagation()}>
              <Checkbox
                checked={isCompleted}
                onCheckedChange={onComplete}
                className={cn(
                  "h-6 w-6",
                  isCompleted && "border-emerald-500 bg-emerald-500"
                )}
              />
            </div>

            {/* Exercise Icon */}
            <div
              className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                isCompleted
                  ? "bg-emerald-100"
                  : "bg-gradient-to-br from-slate-100 to-slate-50"
              )}
            >
              <Dumbbell
                className={cn(
                  "h-6 w-6",
                  isCompleted ? "text-emerald-600" : "text-slate-400"
                )}
              />
            </div>

            {/* Exercise Info */}
            <div className="flex-1 min-w-0">
              <h4
                className={cn(
                  "font-semibold",
                  isCompleted ? "text-emerald-800 line-through" : "text-slate-900"
                )}
              >
                {exercise.name}
              </h4>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <span>{exercise.sets} × {exercise.reps}</span>
                <span>•</span>
                <span>{exercise.restSeconds}s rest</span>
              </div>
            </div>

            {/* Expand Arrow */}
            <ChevronDown
              className={cn(
                "h-5 w-5 text-slate-400 transition-transform duration-200",
                isExpanded && "rotate-180"
              )}
            />
          </div>

          {/* Expanded Details */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 space-y-4">
                  {/* Stats */}
                  <div className="flex items-center gap-4 pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                        <Play className="h-4 w-4 text-slate-600" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Sets</p>
                        <p className="font-semibold text-slate-900">{exercise.sets}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                        <TrendingUp className="h-4 w-4 text-slate-600" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Reps</p>
                        <p className="font-semibold text-slate-900">{exercise.reps}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                        <Clock className="h-4 w-4 text-slate-600" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Tempo</p>
                        <p className="font-semibold text-slate-900">{exercise.tempo}</p>
                      </div>
                    </div>
                  </div>

                  {/* Cues */}
                  {exercise.cues.length > 0 && (
                    <div className="bg-slate-50 rounded-xl p-3 space-y-2">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <Info className="h-4 w-4" />
                        <span className="text-sm font-medium">Form Cues</span>
                      </div>
                      <ul className="space-y-1">
                        {exercise.cues.map((cue, i) => (
                          <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                            <span className="text-emerald-500">•</span>
                            {cue}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Progression */}
                  {exercise.progressionRule && (
                    <div className="flex items-start gap-2 text-sm">
                      <Badge variant="outline" className="shrink-0">
                        Progress
                      </Badge>
                      <p className="text-slate-600">{exercise.progressionRule}</p>
                    </div>
                  )}

                  {/* Rest Timer Button */}
                  {onStartRest && !isCompleted && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onStartRest();
                      }}
                      className={cn(
                        "w-full py-3 rounded-xl text-sm font-medium",
                        "bg-emerald-500 text-white",
                        "hover:bg-emerald-600 transition-colors"
                      )}
                    >
                      Start {exercise.restSeconds}s Rest Timer
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
}

/**
 * CompletedExerciseIndicator - Small indicator for completed exercises
 */
export function CompletedExerciseIndicator({
  completedCount,
  totalCount,
}: {
  completedCount: number;
  totalCount: number;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <CheckCircle
        className={cn(
          "h-4 w-4",
          completedCount === totalCount ? "text-emerald-500" : "text-slate-300"
        )}
      />
      <span className="text-sm text-slate-500">
        {completedCount}/{totalCount}
      </span>
    </div>
  );
}

