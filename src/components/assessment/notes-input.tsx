"use client";

import React from "react";
import { FileText, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface NotesInputProps {
  title: string;
  description?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
}

/**
 * NotesInput - Optional free-text input for additional details
 */
export function NotesInput({
  title,
  description,
  value,
  onChange,
  placeholder = "Add any additional details about your condition...",
  maxLength = 500,
}: NotesInputProps) {
  const characterCount = value.length;
  const isNearLimit = characterCount > maxLength * 0.8;

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
        {description && (
          <p className="text-slate-500">{description}</p>
        )}
      </div>

      <div className="space-y-2">
        <div className="relative">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value.slice(0, maxLength))}
            placeholder={placeholder}
            rows={6}
            className={cn(
              "w-full px-4 py-3 rounded-2xl border-2 border-slate-200",
              "bg-white text-slate-900 placeholder-slate-400",
              "focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20",
              "transition-all duration-200 resize-none"
            )}
          />
          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            <span
              className={cn(
                "text-xs",
                isNearLimit ? "text-amber-500" : "text-slate-400"
              )}
            >
              {characterCount}/{maxLength}
            </span>
          </div>
        </div>
      </div>

      {/* Suggestion Chips */}
      <div className="space-y-3">
        <p className="text-sm font-medium text-slate-600">
          Consider mentioning:
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            "How long ago it started",
            "Previous injuries",
            "What makes it better",
            "What makes it worse",
            "Other symptoms",
          ].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => {
                if (!value.includes(suggestion)) {
                  const prefix = value ? value + "\n" : "";
                  onChange(prefix + suggestion + ": ");
                }
              }}
              className={cn(
                "px-3 py-1.5 rounded-full text-sm transition-all",
                "border border-slate-200 bg-white text-slate-600",
                "hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
              )}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Skip Notice */}
      <div className="bg-slate-50 rounded-2xl p-4 flex items-start gap-3">
        <FileText className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
        <div className="text-sm text-slate-500">
          <p>
            This step is optional. You can skip it and proceed to see your 
            personalized assessment results.
          </p>
        </div>
      </div>
    </div>
  );
}

