"use client";

import React from "react";
import { motion } from "framer-motion";
import { Slider } from "@/components/ui";
import { cn } from "@/lib/utils";

interface PainSliderProps {
  title: string;
  description?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

/**
 * PainSlider - Interactive pain scale slider (0-10)
 * Provides visual feedback and descriptive labels
 */
export function PainSlider({
  title,
  description,
  value,
  onChange,
  min = 0,
  max = 10,
}: PainSliderProps) {
  const painLabels: Record<number, { label: string; color: string }> = {
    0: { label: "No Pain", color: "text-emerald-600" },
    1: { label: "Minimal", color: "text-emerald-500" },
    2: { label: "Mild", color: "text-lime-500" },
    3: { label: "Uncomfortable", color: "text-yellow-500" },
    4: { label: "Moderate", color: "text-yellow-600" },
    5: { label: "Distracting", color: "text-amber-500" },
    6: { label: "Distressing", color: "text-amber-600" },
    7: { label: "Unmanageable", color: "text-orange-500" },
    8: { label: "Intense", color: "text-orange-600" },
    9: { label: "Severe", color: "text-red-500" },
    10: { label: "Worst Possible", color: "text-red-600" },
  };

  const currentLabel = painLabels[Math.round(value)] || painLabels[0];

  // Color gradient based on pain level
  const getGradient = (val: number) => {
    if (val <= 2) return "from-emerald-500 to-lime-500";
    if (val <= 4) return "from-lime-500 to-yellow-500";
    if (val <= 6) return "from-yellow-500 to-amber-500";
    if (val <= 8) return "from-amber-500 to-orange-500";
    return "from-orange-500 to-red-500";
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
        {description && (
          <p className="text-slate-500">{description}</p>
        )}
      </div>

      {/* Pain Scale Display */}
      <div className="text-center space-y-2">
        <motion.div
          key={value}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center justify-center"
        >
          <span
            className={cn(
              "text-7xl font-bold tabular-nums",
              currentLabel.color
            )}
          >
            {value}
          </span>
          <span className="text-4xl text-slate-300 font-light ml-1">/10</span>
        </motion.div>
        <motion.p
          key={currentLabel.label}
          initial={{ y: 5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={cn("text-lg font-medium", currentLabel.color)}
        >
          {currentLabel.label}
        </motion.p>
      </div>

      {/* Slider */}
      <div className="px-4">
        <div
          className={cn(
            "p-6 rounded-2xl bg-gradient-to-r",
            getGradient(value),
            "bg-opacity-10"
          )}
          style={{
            background: `linear-gradient(to right, rgba(16, 185, 129, 0.1), rgba(239, 68, 68, ${value / 20}))`,
          }}
        >
          <Slider
            value={[value]}
            onValueChange={([val]) => onChange(val)}
            min={min}
            max={max}
            step={1}
            className="w-full"
          />
        </div>

        {/* Scale markers */}
        <div className="flex justify-between mt-3 px-1">
          {[0, 2, 4, 6, 8, 10].map((num) => (
            <button
              key={num}
              onClick={() => onChange(num)}
              className={cn(
                "text-xs font-medium transition-colors",
                value === num ? "text-slate-900" : "text-slate-400"
              )}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      {/* Pain Scale Guide */}
      <div className="bg-slate-50 rounded-2xl p-4 space-y-2">
        <p className="text-sm font-medium text-slate-700">Pain Scale Guide</p>
        <div className="grid grid-cols-3 gap-2 text-xs text-slate-500">
          <div>
            <span className="text-emerald-600 font-medium">0-2:</span> Mild, doesn&apos;t limit activity
          </div>
          <div>
            <span className="text-amber-600 font-medium">3-6:</span> Moderate, affects some activities
          </div>
          <div>
            <span className="text-red-600 font-medium">7-10:</span> Severe, significantly limits function
          </div>
        </div>
      </div>
    </div>
  );
}

