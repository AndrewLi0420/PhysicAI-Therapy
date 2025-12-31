"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, X, Volume2, VolumeX } from "lucide-react";
import { Button, Dialog, DialogContent } from "@/components/ui";
import { cn, formatDuration } from "@/lib/utils";

interface RestTimerProps {
  initialSeconds: number;
  isOpen: boolean;
  onClose: () => void;
  onComplete?: () => void;
}

/**
 * RestTimer - Countdown timer for rest periods between sets
 * Modal overlay with visual countdown and audio cue
 */
export function RestTimer({
  initialSeconds,
  isOpen,
  onClose,
  onComplete,
}: RestTimerProps) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Reset timer when opened with new duration
  useEffect(() => {
    if (isOpen) {
      setSeconds(initialSeconds);
      setIsRunning(true);
    }
  }, [isOpen, initialSeconds]);

  // Countdown logic
  useEffect(() => {
    if (!isOpen || !isRunning || seconds <= 0) return;

    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          // Play completion sound (mocked)
          if (soundEnabled) {
            // Would play audio here
          }
          onComplete?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, isRunning, seconds, soundEnabled, onComplete]);

  const togglePause = () => setIsRunning(!isRunning);
  
  const resetTimer = () => {
    setSeconds(initialSeconds);
    setIsRunning(true);
  };

  const addTime = (amount: number) => {
    setSeconds((prev) => Math.max(0, prev + amount));
  };

  // Calculate progress
  const progress = ((initialSeconds - seconds) / initialSeconds) * 100;
  
  // Determine color based on time remaining
  const getTimerColor = () => {
    if (seconds <= 5) return "text-red-500";
    if (seconds <= 10) return "text-amber-500";
    return "text-emerald-500";
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-sm p-0 overflow-hidden bg-slate-900 border-slate-800">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800">
          <h3 className="font-semibold text-white">Rest Timer</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 text-slate-400" />
              ) : (
                <VolumeX className="h-4 w-4 text-slate-500" />
              )}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="h-4 w-4 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Timer Display */}
        <div className="p-8 flex flex-col items-center">
          {/* Circular Progress */}
          <div className="relative w-48 h-48">
            {/* Background circle */}
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-slate-800"
              />
              <motion.circle
                cx="96"
                cy="96"
                r="88"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                className={getTimerColor()}
                strokeDasharray={2 * Math.PI * 88}
                initial={{ strokeDashoffset: 0 }}
                animate={{
                  strokeDashoffset: (2 * Math.PI * 88 * (100 - progress)) / 100,
                }}
                transition={{ duration: 0.5 }}
              />
            </svg>

            {/* Time Display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span
                key={seconds}
                initial={{ scale: 1.1, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                className={cn(
                  "text-5xl font-bold tabular-nums",
                  getTimerColor()
                )}
              >
                {formatDuration(seconds)}
              </motion.span>
              <span className="text-slate-500 text-sm mt-1">
                {isRunning ? "remaining" : seconds === 0 ? "complete!" : "paused"}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={() => addTime(-10)}
              className="border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              -10
            </Button>

            <Button
              size="lg"
              onClick={togglePause}
              className={cn(
                "w-16 h-16 rounded-full",
                isRunning
                  ? "bg-amber-500 hover:bg-amber-600"
                  : "bg-emerald-500 hover:bg-emerald-600"
              )}
            >
              {isRunning ? (
                <Pause className="h-6 w-6" />
              ) : (
                <Play className="h-6 w-6 ml-1" />
              )}
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={() => addTime(10)}
              className="border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              +10
            </Button>
          </div>

          {/* Reset Button */}
          <button
            onClick={resetTimer}
            className="flex items-center gap-2 mt-4 text-slate-400 hover:text-slate-300 transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="text-sm">Reset to {initialSeconds}s</span>
          </button>
        </div>

        {/* Done when complete */}
        {seconds === 0 && (
          <div className="p-4 border-t border-slate-800">
            <Button
              className="w-full"
              onClick={onClose}
            >
              Rest Complete - Continue
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

/**
 * MiniRestTimer - Compact inline timer display
 */
export function MiniRestTimer({
  seconds,
  isRunning,
  onToggle,
}: {
  seconds: number;
  isRunning: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium",
        "transition-colors",
        isRunning
          ? "bg-emerald-100 text-emerald-700"
          : "bg-slate-100 text-slate-600"
      )}
    >
      {isRunning ? (
        <Pause className="h-3.5 w-3.5" />
      ) : (
        <Play className="h-3.5 w-3.5" />
      )}
      <span className="tabular-nums">{formatDuration(seconds)}</span>
    </button>
  );
}

