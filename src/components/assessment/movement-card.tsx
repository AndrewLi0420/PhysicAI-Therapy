"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, CheckCircle, AlertCircle, Activity } from "lucide-react";
import { Button, Slider, Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui";
import { cn } from "@/lib/utils";
import { TestResult } from "@/lib/models";

interface MovementTest {
  testName: string;
  instructions: string;
  imageUrl: string;
}

interface MovementCardProps {
  title: string;
  description?: string;
  tests: MovementTest[];
  onComplete: (results: TestResult[]) => void;
  existingResults?: TestResult[];
}

/**
 * MovementCard - Guided movement test component
 * Shows instructions, tracks pain response, and records results
 */
export function MovementCard({
  title,
  description,
  tests,
  onComplete,
  existingResults = [],
}: MovementCardProps) {
  const [results, setResults] = useState<TestResult[]>([]);
  const [showPainModal, setShowPainModal] = useState(false);
  const [currentPainLevel, setCurrentPainLevel] = useState(0);

  // Calculate which test we're on based on results collected in this session
  const currentTestIndex = results.length;
  const currentTest = tests[currentTestIndex];
  const allTestsComplete = currentTestIndex >= tests.length;

  // If no tests needed, just show continue
  if (tests.length === 0) {
    return (
      <div className="space-y-6 text-center">
        <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
        <p className="text-slate-500">No movement tests required for this area.</p>
        <Button onClick={() => onComplete([])}>Continue</Button>
      </div>
    );
  }

  const handleTestComplete = (painLevel: number, didComplete: boolean) => {
    const result: TestResult = {
      testName: currentTest.testName,
      painLevel,
      completed: didComplete,
    };

    const newResults = [...results, result];
    setResults(newResults);
    setShowPainModal(false);
    setCurrentPainLevel(0);

    // If all tests done, automatically proceed
    if (newResults.length >= tests.length) {
      onComplete(newResults);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
        {description && (
          <p className="text-slate-500">{description}</p>
        )}
      </div>

      {/* Test Progress */}
      <div className="flex items-center justify-center gap-2">
        {tests.map((test, i) => {
          const result = results[i];
          const isCurrentTest = i === currentTestIndex && !allTestsComplete;

          return (
            <div
              key={test.testName}
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center transition-all",
                result
                  ? result.painLevel > 4
                    ? "bg-amber-100"
                    : "bg-emerald-100"
                  : isCurrentTest
                    ? "bg-emerald-500"
                    : "bg-slate-100"
              )}
            >
              {result ? (
                result.painLevel > 4 ? (
                  <AlertCircle className="h-4 w-4 text-amber-600" />
                ) : (
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                )
              ) : isCurrentTest ? (
                <Activity className="h-4 w-4 text-white" />
              ) : (
                <span className="text-xs text-slate-400">{i + 1}</span>
              )}
            </div>
          );
        })}
      </div>

      {!allTestsComplete && currentTest && (
        <motion.div
          key={currentTest.testName}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* Test Image/Placeholder */}
          <div className="relative aspect-video bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
                  <Activity className="h-8 w-8 text-emerald-600" />
                </div>
                <p className="text-sm font-medium text-slate-600">
                  {currentTest.testName.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())}
                </p>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-slate-50 rounded-2xl p-4 space-y-3">
            <h3 className="font-semibold text-slate-900">Instructions</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {currentTest.instructions}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => handleTestComplete(0, false)}
            >
              Skip Test
            </Button>
            <Button
              className="flex-1 gap-2"
              onClick={() => setShowPainModal(true)}
            >
              <Play className="h-4 w-4" />
              Start Test
            </Button>
          </div>
        </motion.div>
      )}

      {allTestsComplete && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-4 py-8"
        >
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
            <CheckCircle className="h-8 w-8 text-emerald-600" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Tests Complete</h3>
            <p className="text-sm text-slate-500">
              {results.filter((r) => r.painLevel > 4).length} of {results.length} tests showed significant pain
            </p>
          </div>

          <Button
            onClick={() => onComplete(results)}
            className="min-w-[200px]"
          >
            Continue
          </Button>
        </motion.div>
      )}

      {/* Pain Response Modal */}
      <Dialog open={showPainModal} onOpenChange={setShowPainModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Did this movement cause pain?</DialogTitle>
            <DialogDescription>
              Rate any pain you experienced during the movement
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div className="text-center">
              <span className="text-5xl font-bold text-slate-900">
                {currentPainLevel}
              </span>
              <span className="text-2xl text-slate-400">/10</span>
            </div>

            <Slider
              value={[currentPainLevel]}
              onValueChange={([val]) => setCurrentPainLevel(val)}
              min={0}
              max={10}
              step={1}
            />

            <div className="flex justify-between text-xs text-slate-500">
              <span>No Pain</span>
              <span>Severe Pain</span>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => handleTestComplete(currentPainLevel, false)}
            >
              Couldn&apos;t Complete
            </Button>
            <Button
              className="flex-1"
              onClick={() => handleTestComplete(currentPainLevel, true)}
            >
              Completed
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
