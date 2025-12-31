"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button, Progress } from "@/components/ui";
import { cn } from "@/lib/utils";

interface StepWizardProps {
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
  isLastStep?: boolean;
  onComplete?: () => void;
  children: React.ReactNode;
}

/**
 * StepWizard - Animated step-by-step assessment wrapper
 * Handles navigation, progress, and step transitions
 */
export function StepWizard({
  currentStep,
  totalSteps,
  onNext,
  onBack,
  canProceed,
  isLastStep = false,
  onComplete,
  children,
}: StepWizardProps) {
  const progress = Math.round((currentStep / (totalSteps - 1)) * 100);

  const handleNext = () => {
    if (isLastStep && onComplete) {
      onComplete();
    } else {
      onNext();
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Progress Header */}
      <div className="sticky top-16 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-4 py-3">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">
              Step {currentStep + 1} of {totalSteps}
            </span>
            <span className="text-sm font-semibold text-emerald-600">
              {progress}%
            </span>
          </div>
          <Progress value={progress} className="h-1.5" />
        </div>
      </div>

      {/* Step Content with Animation */}
      <div className="flex-1 px-4 py-6 overflow-y-auto">
        <div className="max-w-lg mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ 
                duration: 0.25,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="sticky bottom-16 md:bottom-0 z-30 bg-white/80 backdrop-blur-xl border-t border-slate-100 px-4 py-4">
        <div className="max-w-lg mx-auto flex items-center justify-between gap-4">
          <Button
            variant="ghost"
            onClick={onBack}
            disabled={currentStep === 0}
            className={cn(
              "gap-1",
              currentStep === 0 && "opacity-0 pointer-events-none"
            )}
          >
            <ChevronLeft className="h-4 w-4" />
            Back
          </Button>

          <Button
            onClick={handleNext}
            disabled={!canProceed}
            className="gap-1 min-w-[120px]"
          >
            {isLastStep ? "Complete" : "Continue"}
            {!isLastStep && <ChevronRight className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
}

/**
 * StepIndicator - Visual step dots
 */
export function StepIndicator({
  currentStep,
  totalSteps,
  className,
}: {
  currentStep: number;
  totalSteps: number;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      {Array.from({ length: totalSteps }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "h-1.5 rounded-full transition-all duration-300",
            i === currentStep
              ? "w-6 bg-emerald-500"
              : i < currentStep
              ? "w-1.5 bg-emerald-300"
              : "w-1.5 bg-slate-200"
          )}
        />
      ))}
    </div>
  );
}

