"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuestionOption {
  value: string;
  label: string;
  icon?: string;
  description?: string;
}

interface QuestionCardProps {
  title: string;
  description?: string;
  options: QuestionOption[];
  value: string | undefined;
  onChange: (value: string) => void;
  multiSelect?: boolean;
  selectedValues?: string[];
}

/**
 * QuestionCard - Single/multiple choice question component
 * Large tappable cards with animations for selection
 */
export function QuestionCard({
  title,
  description,
  options,
  value,
  onChange,
}: QuestionCardProps) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
        {description && (
          <p className="text-slate-500">{description}</p>
        )}
      </div>

      <div className="grid gap-3">
        {options.map((option, index) => {
          const isSelected = value === option.value;

          return (
            <motion.button
              key={option.value}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onChange(option.value)}
              className={cn(
                "relative w-full p-4 rounded-2xl border-2 text-left transition-all duration-200",
                "hover:shadow-md hover:scale-[1.01] active:scale-[0.99]",
                isSelected
                  ? "border-emerald-500 bg-emerald-50/50 shadow-md shadow-emerald-500/10"
                  : "border-slate-200 bg-white hover:border-slate-300"
              )}
            >
              <div className="flex items-start gap-4">
                {option.icon && (
                  <span className="text-2xl">{option.icon}</span>
                )}
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-slate-900">
                    {option.label}
                  </div>
                  {option.description && (
                    <p className="text-sm text-slate-500 mt-0.5">
                      {option.description}
                    </p>
                  )}
                </div>
                <div
                  className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-200",
                    isSelected
                      ? "border-emerald-500 bg-emerald-500"
                      : "border-slate-300"
                  )}
                >
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500 }}
                    >
                      <Check className="h-3.5 w-3.5 text-white" />
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * SportSelector - Special variant for sport selection with grid layout
 */
export function SportSelector({
  title,
  description,
  options,
  value,
  onChange,
}: QuestionCardProps) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
        {description && (
          <p className="text-slate-500">{description}</p>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {options.map((option, index) => {
          const isSelected = value === option.value;

          return (
            <motion.button
              key={option.value}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.03 }}
              onClick={() => onChange(option.value)}
              className={cn(
                "relative p-4 rounded-2xl border-2 text-center transition-all duration-200",
                "hover:shadow-md hover:scale-[1.02] active:scale-[0.98]",
                isSelected
                  ? "border-emerald-500 bg-emerald-50/50 shadow-md shadow-emerald-500/10"
                  : "border-slate-200 bg-white hover:border-slate-300"
              )}
            >
              {option.icon && (
                <span className="text-3xl block mb-2">{option.icon}</span>
              )}
              <div className="font-medium text-slate-900 text-sm">
                {option.label}
              </div>
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center"
                >
                  <Check className="h-3 w-3 text-white" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

