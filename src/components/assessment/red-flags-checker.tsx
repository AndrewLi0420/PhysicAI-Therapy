"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import { RedFlags } from "@/lib/models";

interface RedFlagOption {
  key: keyof RedFlags;
  label: string;
  description: string;
  isUrgent?: boolean;
}

const redFlagOptions: RedFlagOption[] = [
  {
    key: "numbnessTingling",
    label: "Numbness or tingling",
    description: "In arms, legs, hands, or feet",
  },
  {
    key: "instabilityGivingWay",
    label: "Instability or giving way",
    description: "Joint feels unstable or buckles",
  },
  {
    key: "unableToBearWeight",
    label: "Unable to bear weight",
    description: "Cannot put weight on affected area",
  },
  {
    key: "fever",
    label: "Fever or chills",
    description: "Associated with the pain",
    isUrgent: true,
  },
  {
    key: "nightPain",
    label: "Severe night pain",
    description: "Pain wakes you from sleep",
  },
  {
    key: "bowelBladderChanges",
    label: "Bowel or bladder changes",
    description: "Loss of control or changes",
    isUrgent: true,
  },
  {
    key: "significantSwelling",
    label: "Significant swelling",
    description: "Rapid or severe swelling",
  },
  {
    key: "deformity",
    label: "Visible deformity",
    description: "Obvious change in shape",
    isUrgent: true,
  },
];

interface RedFlagsCheckerProps {
  title: string;
  description?: string;
  value: Partial<RedFlags>;
  onChange: (flags: Partial<RedFlags>) => void;
}

/**
 * RedFlagsChecker - Safety screening component
 * Identifies serious symptoms requiring medical attention
 */
export function RedFlagsChecker({
  title,
  description,
  value,
  onChange,
}: RedFlagsCheckerProps) {
  const [showWarning, setShowWarning] = useState(false);

  const handleToggle = (key: keyof RedFlags) => {
    const newValue = !value[key];
    const newFlags = { ...value, [key]: newValue };
    onChange(newFlags);

    // Show warning if an urgent flag is selected
    const option = redFlagOptions.find((o) => o.key === key);
    if (option?.isUrgent && newValue) {
      setShowWarning(true);
    }
  };

  const activeFlags = Object.entries(value).filter(([, v]) => v).length;
  const hasUrgentFlags = redFlagOptions
    .filter((o) => o.isUrgent)
    .some((o) => value[o.key]);

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
        {description && (
          <p className="text-slate-500">{description}</p>
        )}
      </div>

      {/* Warning Banner */}
      <AnimatePresence>
        {hasUrgentFlags && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex gap-3">
              <AlertTriangle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-red-800">
                  Important: Please seek medical evaluation
                </p>
                <p className="text-sm text-red-600 mt-1">
                  Your selected symptoms may require professional assessment. 
                  While you can continue for educational content, we strongly 
                  recommend consulting a healthcare provider.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Flags List */}
      <div className="space-y-3">
        {redFlagOptions.map((option) => {
          const isSelected = value[option.key] === true;

          return (
            <motion.button
              key={option.key}
              onClick={() => handleToggle(option.key)}
              className={cn(
                "w-full p-4 rounded-2xl border-2 text-left transition-all duration-200",
                "hover:shadow-md active:scale-[0.99]",
                isSelected
                  ? option.isUrgent
                    ? "border-red-400 bg-red-50"
                    : "border-amber-400 bg-amber-50"
                  : "border-slate-200 bg-white hover:border-slate-300"
              )}
            >
              <div className="flex items-start gap-4">
                <div
                  className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all",
                    isSelected
                      ? option.isUrgent
                        ? "border-red-500 bg-red-500"
                        : "border-amber-500 bg-amber-500"
                      : "border-slate-300"
                  )}
                >
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    >
                      <AlertTriangle className="h-3 w-3 text-white" />
                    </motion.div>
                  )}
                </div>
                <div className="flex-1">
                  <div
                    className={cn(
                      "font-medium",
                      isSelected
                        ? option.isUrgent
                          ? "text-red-800"
                          : "text-amber-800"
                        : "text-slate-900"
                    )}
                  >
                    {option.label}
                    {option.isUrgent && (
                      <span className="ml-2 text-xs text-red-500 font-semibold">
                        URGENT
                      </span>
                    )}
                  </div>
                  <p
                    className={cn(
                      "text-sm mt-0.5",
                      isSelected
                        ? option.isUrgent
                          ? "text-red-600"
                          : "text-amber-600"
                        : "text-slate-500"
                    )}
                  >
                    {option.description}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Summary */}
      <div className="bg-slate-50 rounded-2xl p-4 flex items-center gap-3">
        {activeFlags === 0 ? (
          <>
            <CheckCircle className="h-5 w-5 text-emerald-500" />
            <p className="text-sm text-slate-600">
              No concerning symptoms selected
            </p>
          </>
        ) : (
          <>
            <XCircle
              className={cn(
                "h-5 w-5",
                hasUrgentFlags ? "text-red-500" : "text-amber-500"
              )}
            />
            <p className="text-sm text-slate-600">
              {activeFlags} symptom{activeFlags > 1 ? "s" : ""} selected
              {hasUrgentFlags && " - Professional evaluation recommended"}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

