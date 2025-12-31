"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  CheckCircle, 
  AlertTriangle, 
  ChevronRight, 
  ArrowRight,
  Activity,
  Target,
  Lightbulb 
} from "lucide-react";
import { Card, CardContent, Badge, Button } from "@/components/ui";
import { cn, getConfidenceColor } from "@/lib/utils";
import { RankedInjury, AiDiagnosisResult } from "@/lib/models";

interface ResultCardsProps {
  result: AiDiagnosisResult;
  selectedIndex: number;
  onSelect: (index: number) => void;
  onCreatePlan: () => void;
}

/**
 * ResultCards - Display ranked diagnosis results with confidence levels
 */
export function ResultCards({
  result,
  selectedIndex,
  onSelect,
  onCreatePlan,
}: ResultCardsProps) {
  return (
    <div className="space-y-6">
      {/* Urgent Warning */}
      {result.seekCareNow && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border border-red-200 rounded-2xl p-4 flex gap-3"
        >
          <AlertTriangle className="h-6 w-6 text-red-500 shrink-0" />
          <div>
            <h3 className="font-semibold text-red-800">
              Seek Professional Care
            </h3>
            <p className="text-sm text-red-600 mt-1">
              Your symptoms suggest you should consult a healthcare provider 
              for proper evaluation. Continue for educational information only.
            </p>
          </div>
        </motion.div>
      )}

      {/* Ranked Results */}
      <div className="space-y-4">
        <h3 className="font-semibold text-slate-700 px-1">
          Most Likely Conditions
        </h3>
        
        {result.ranked.map((injury, index) => (
          <InjuryResultCard
            key={injury.injuryId}
            injury={injury}
            rank={index + 1}
            isSelected={selectedIndex === index}
            onSelect={() => onSelect(index)}
          />
        ))}
      </div>

      {/* Selected Injury Details */}
      {result.ranked[selectedIndex] && (
        <SelectedInjuryDetails
          injury={result.ranked[selectedIndex]}
          onCreatePlan={onCreatePlan}
        />
      )}

      {/* Disclaimer */}
      <div className="bg-slate-50 rounded-2xl p-4 text-sm text-slate-500">
        {result.overallDisclaimer}
      </div>
    </div>
  );
}

/**
 * Individual injury result card
 */
function InjuryResultCard({
  injury,
  rank,
  isSelected,
  onSelect,
}: {
  injury: RankedInjury;
  rank: number;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: rank * 0.1 }}
    >
      <Card
        className={cn(
          "cursor-pointer transition-all duration-200 hover:shadow-md",
          isSelected && "ring-2 ring-emerald-500 shadow-lg"
        )}
        onClick={onSelect}
      >
        <CardContent className="p-4">
          <div className="flex items-start gap-4">
            {/* Rank Badge */}
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-sm",
                rank === 1
                  ? "bg-emerald-100 text-emerald-700"
                  : rank === 2
                  ? "bg-amber-100 text-amber-700"
                  : "bg-slate-100 text-slate-600"
              )}
            >
              {rank}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-semibold text-slate-900">
                  {injury.injuryName}
                </h4>
                <Badge variant={injury.confidence} className="shrink-0">
                  {injury.confidence}
                </Badge>
              </div>

              {/* Top reason */}
              <p className="text-sm text-slate-500 mt-1 line-clamp-2">
                {injury.why[0]}
              </p>

              {/* Red flags */}
              {injury.redFlags.length > 0 && (
                <div className="flex items-center gap-1 mt-2 text-amber-600">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span className="text-xs font-medium">
                    {injury.redFlags.length} concern{injury.redFlags.length > 1 ? "s" : ""} noted
                  </span>
                </div>
              )}
            </div>

            <ChevronRight
              className={cn(
                "h-5 w-5 shrink-0 transition-transform",
                isSelected ? "text-emerald-500 rotate-90" : "text-slate-300"
              )}
            />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

/**
 * Expanded details for selected injury
 */
function SelectedInjuryDetails({
  injury,
  onCreatePlan,
}: {
  injury: RankedInjury;
  onCreatePlan: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="space-y-4"
    >
      {/* Why This Condition */}
      <Card>
        <CardContent className="p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-emerald-500" />
            <h4 className="font-semibold text-slate-900">Why This Condition?</h4>
          </div>
          <ul className="space-y-2">
            {injury.why.map((reason, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-600">{reason}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* What To Do Next */}
      <Card>
        <CardContent className="p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-amber-500" />
            <h4 className="font-semibold text-slate-900">Recommended Next Steps</h4>
          </div>
          <ul className="space-y-2">
            {injury.whatToDoNext.map((step, i) => (
              <li key={i} className="flex items-start gap-2">
                <ArrowRight className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-600">{step}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Create Plan CTA */}
      <Button
        size="lg"
        className="w-full gap-2"
        onClick={onCreatePlan}
      >
        <Activity className="h-5 w-5" />
        Create Recovery Plan
      </Button>
    </motion.div>
  );
}

/**
 * ConfidenceChip - Small confidence indicator
 */
export function ConfidenceChip({
  confidence,
  className,
}: {
  confidence: "low" | "medium" | "high";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border",
        getConfidenceColor(confidence),
        className
      )}
    >
      {confidence}
    </span>
  );
}

