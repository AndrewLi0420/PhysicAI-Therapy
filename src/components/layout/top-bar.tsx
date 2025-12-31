"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

interface TopBarProps {
  title?: string;
  showBackButton?: boolean;
  onBack?: () => void;
  className?: string;
}

/**
 * TopBar - Sticky header with navigation and branding
 */
export function TopBar({
  title,
  showBackButton = false,
  onBack,
  className,
}: TopBarProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 h-16",
        "bg-white/80 backdrop-blur-xl border-b border-slate-200/60",
        "flex items-center justify-between px-4",
        className
      )}
    >
      <div className="flex items-center gap-3">
        {showBackButton ? (
          <button
            onClick={handleBack}
            className="p-2 -ml-2 rounded-xl hover:bg-slate-100 transition-colors"
            aria-label="Go back"
          >
            <ChevronLeft className="h-5 w-5 text-slate-600" />
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <Activity className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-slate-900 hidden sm:block">
              PhysicAI
            </span>
          </div>
        )}
        
        {title && (
          <h1 className="font-semibold text-slate-900 truncate">
            {title}
          </h1>
        )}
      </div>

      {/* Right side - could add profile/settings icon */}
      <div className="w-8" />
    </header>
  );
}

