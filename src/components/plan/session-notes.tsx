"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Smile, Meh, Frown, CheckCircle } from "lucide-react";
import { Button, Slider, Card, CardContent } from "@/components/ui";
import { cn } from "@/lib/utils";

interface SessionNotesProps {
  onComplete: (data: {
    notes: string;
    painLevel: number;
    rating?: number;
  }) => void;
  defaultNotes?: string;
  defaultPainLevel?: number;
}

/**
 * SessionNotes - Post-workout feedback component
 * Captures how the session felt and any pain responses
 */
export function SessionNotes({
  onComplete,
  defaultNotes = "",
  defaultPainLevel = 0,
}: SessionNotesProps) {
  const [notes, setNotes] = useState(defaultNotes);
  const [painLevel, setPainLevel] = useState(defaultPainLevel);
  const [rating, setRating] = useState<number | undefined>();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    onComplete({ notes, painLevel, rating });
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-4">
          <CheckCircle className="h-8 w-8 text-emerald-600" />
        </div>
        <h3 className="font-semibold text-slate-900">Workout Complete!</h3>
        <p className="text-sm text-slate-500 mt-1">
          Great job. Your progress has been saved.
        </p>
      </motion.div>
    );
  }

  return (
    <Card>
      <CardContent className="p-5 space-y-6">
        <div className="flex items-center gap-2 text-slate-700">
          <MessageSquare className="h-5 w-5" />
          <h3 className="font-semibold">Session Feedback</h3>
        </div>

        {/* How did it feel? */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-700">
            How did this workout feel?
          </label>
          <div className="flex justify-center gap-4">
            {[
              { value: 1, icon: Frown, label: "Hard" },
              { value: 2, icon: Meh, label: "Okay" },
              { value: 3, icon: Smile, label: "Great" },
            ].map(({ value, icon: Icon, label }) => (
              <button
                key={value}
                onClick={() => setRating(value)}
                className={cn(
                  "flex flex-col items-center gap-1 p-3 rounded-xl transition-all",
                  rating === value
                    ? "bg-emerald-100 text-emerald-700"
                    : "hover:bg-slate-100 text-slate-400"
                )}
              >
                <Icon className="h-8 w-8" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Post-session pain */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-slate-700">
              Post-workout pain level
            </label>
            <span
              className={cn(
                "text-lg font-bold",
                painLevel <= 3
                  ? "text-emerald-600"
                  : painLevel <= 6
                  ? "text-amber-600"
                  : "text-red-600"
              )}
            >
              {painLevel}/10
            </span>
          </div>
          <Slider
            value={[painLevel]}
            onValueChange={([val]) => setPainLevel(val)}
            min={0}
            max={10}
            step={1}
          />
          <div className="flex justify-between text-xs text-slate-400">
            <span>No pain</span>
            <span>Severe</span>
          </div>
          
          {/* Pain guidance */}
          {painLevel > 5 && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-amber-600 bg-amber-50 p-3 rounded-lg"
            >
              Pain above 5/10 after exercise may indicate the workout was too 
              intense. Consider reducing intensity next session.
            </motion.p>
          )}
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Notes (optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="How did specific exercises feel? Any issues?"
            rows={3}
            className={cn(
              "w-full px-4 py-3 rounded-xl border-2 border-slate-200",
              "bg-white text-slate-900 placeholder-slate-400",
              "focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20",
              "transition-all duration-200 resize-none text-sm"
            )}
          />
        </div>

        <Button
          className="w-full"
          onClick={handleSubmit}
        >
          Complete Workout
        </Button>
      </CardContent>
    </Card>
  );
}

/**
 * QuickFeedback - Minimal inline feedback option
 */
export function QuickFeedback({
  onSelect,
}: {
  onSelect: (rating: number) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-slate-500">Quick feedback:</span>
      {[1, 2, 3].map((value) => (
        <button
          key={value}
          onClick={() => onSelect(value)}
          className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center",
            "hover:bg-slate-100 transition-colors",
            "text-slate-400 hover:text-emerald-600"
          )}
        >
          {value === 1 ? "😓" : value === 2 ? "😐" : "😊"}
        </button>
      ))}
    </div>
  );
}

