"use client";

import React from "react";
import { AlertTriangle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface DisclaimerBannerProps {
  variant?: "info" | "warning" | "urgent";
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}

/**
 * DisclaimerBanner - Safety disclaimer shown during assessment and results
 * IMPORTANT: This ensures users understand this is educational guidance only
 */
export function DisclaimerBanner({
  variant = "info",
  dismissible = false,
  onDismiss,
  className,
}: DisclaimerBannerProps) {
  const [dismissed, setDismissed] = React.useState(false);

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    onDismiss?.();
  };

  const variants = {
    info: {
      bg: "bg-slate-50 border-slate-200",
      icon: Info,
      iconColor: "text-slate-500",
      text: "text-slate-600",
      message: "Educational guidance only. Not a medical diagnosis.",
    },
    warning: {
      bg: "bg-amber-50 border-amber-200",
      icon: AlertTriangle,
      iconColor: "text-amber-500",
      text: "text-amber-700",
      message: "This is educational guidance only. Seek a clinician for medical advice.",
    },
    urgent: {
      bg: "bg-red-50 border-red-200",
      icon: AlertTriangle,
      iconColor: "text-red-500",
      text: "text-red-700",
      message: "⚠️ Your symptoms suggest you should seek professional medical evaluation soon.",
    },
  };

  const config = variants[variant];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "flex items-start gap-3 px-4 py-3 rounded-xl border",
        config.bg,
        className
      )}
      role="alert"
    >
      <Icon className={cn("h-5 w-5 shrink-0 mt-0.5", config.iconColor)} />
      <p className={cn("text-sm flex-1", config.text)}>
        {config.message}
      </p>
      {dismissible && (
        <button
          onClick={handleDismiss}
          className={cn(
            "p-1 rounded-lg hover:bg-black/5 transition-colors",
            config.iconColor
          )}
          aria-label="Dismiss"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

/**
 * CompactDisclaimer - Smaller inline disclaimer for results pages
 */
export function CompactDisclaimer({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "text-xs text-slate-400 text-center",
        className
      )}
    >
      Educational guidance only • Not a diagnosis • Seek a clinician for medical advice
    </p>
  );
}

