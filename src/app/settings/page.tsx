"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  User,
  Key,
  Shield,
  Trash2,
  Info,
  ExternalLink,
  Activity
} from "lucide-react";
import { AppShell, DisclaimerBanner } from "@/components/layout";
import { Card, CardContent, Button } from "@/components/ui";
import { useShallow } from "zustand/shallow";
import { useAssessmentStore, selectWorkoutStats } from "@/lib/store";

/**
 * Settings Page - Profile, AI key status, and app information
 */
export default function SettingsPage() {
  const { plan, completions, resetAll } = useAssessmentStore();
  const stats = useAssessmentStore(useShallow(selectWorkoutStats));

  // Check if API key is configured (mock check)
  const hasApiKey = process.env.NEXT_PUBLIC_HAS_API_KEY === "true";

  const handleClearData = () => {
    if (confirm("Are you sure you want to clear all data? This cannot be undone.")) {
      resetAll();
      window.location.reload();
    }
  };

  return (
    <AppShell
      showTopBar={true}
      topBarTitle="Settings"
      showBottomNav={true}
    >
      <div className="px-4 py-6 max-w-2xl mx-auto space-y-6">
        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                  <User className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    Your Profile
                  </h2>
                  <p className="text-slate-500 text-sm">
                    Data stored locally on your device
                  </p>
                </div>
              </div>

              {/* Stats */}
              {plan && (
                <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-100">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-slate-900">
                      {stats.completedWorkouts}
                    </p>
                    <p className="text-xs text-slate-500">Workouts</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-slate-900">
                      {stats.currentPhase}
                    </p>
                    <p className="text-xs text-slate-500">Current Phase</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-emerald-600">
                      {Math.round((stats.completedWorkouts / Math.max(stats.totalWorkouts, 1)) * 100)}%
                    </p>
                    <p className="text-xs text-slate-500">Progress</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* AI Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <Key className="h-5 w-5 text-slate-400" />
                <h3 className="font-semibold text-slate-900">AI Configuration</h3>
              </div>

              <div className={`p-4 rounded-xl ${hasApiKey ? "bg-emerald-50" : "bg-slate-50"}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${hasApiKey ? "bg-emerald-500" : "bg-slate-300"}`} />
                  <div>
                    <p className="font-medium text-slate-900">
                      {hasApiKey ? "AI Enabled" : "Using Mock Responses"}
                    </p>
                    <p className="text-sm text-slate-500">
                      {hasApiKey
                        ? "OpenAI API connected for enhanced personalization"
                        : "Realistic mock data is being used. Set OPENAI_API_KEY for live AI."}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Disclaimer Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="h-5 w-5 text-amber-500" />
                <h3 className="font-semibold text-slate-900">Safety & Disclaimers</h3>
              </div>

              <DisclaimerBanner variant="warning" />

              <div className="mt-4 space-y-3 text-sm text-slate-600">
                <p>
                  <strong>PhysicAI Therapy is educational software only.</strong> It is not
                  a medical device and does not provide medical diagnoses.
                </p>
                <p>
                  All recommendations are for informational purposes and should not
                  replace professional medical advice, diagnosis, or treatment.
                </p>
                <p>
                  If you experience severe symptoms, worsening pain, or have concerns,
                  please consult a qualified healthcare provider.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* About Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <Info className="h-5 w-5 text-slate-400" />
                <h3 className="font-semibold text-slate-900">About PhysicAI</h3>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                  <Activity className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">PhysicAI Therapy</p>
                  <p className="text-sm text-slate-500">Version 1.0.0</p>
                </div>
              </div>

              <p className="text-sm text-slate-600 mb-4">
                AI-guided injury recovery and return-to-sport training.
                Built with modern web technologies and designed for athletes.
              </p>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-1.5">
                  <ExternalLink className="h-3.5 w-3.5" />
                  Documentation
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Data Management */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-red-200">
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <Trash2 className="h-5 w-5 text-red-500" />
                <h3 className="font-semibold text-slate-900">Data Management</h3>
              </div>

              <p className="text-sm text-slate-600 mb-4">
                All your data is stored locally on your device. Clearing data will
                remove your assessment history, recovery plan, and workout progress.
              </p>

              <Button
                variant="destructive"
                size="sm"
                onClick={handleClearData}
                className="gap-1.5"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear All Data
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-400 pt-4">
          Educational guidance only • Not medical advice • © 2024 PhysicAI
        </p>
      </div>
    </AppShell>
  );
}

