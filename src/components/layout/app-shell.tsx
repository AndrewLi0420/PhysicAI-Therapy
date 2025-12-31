"use client";

import React from "react";
import { TopBar } from "./top-bar";
import { BottomNav } from "./bottom-nav";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: React.ReactNode;
  showTopBar?: boolean;
  showBottomNav?: boolean;
  topBarTitle?: string;
  showBackButton?: boolean;
  onBack?: () => void;
  className?: string;
}

/**
 * AppShell - Main layout wrapper providing consistent app structure
 * Mobile-first design with sticky navigation
 */
export function AppShell({
  children,
  showTopBar = true,
  showBottomNav = true,
  topBarTitle,
  showBackButton = false,
  onBack,
  className,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Subtle background pattern */}
      <div className="fixed inset-0 -z-10 opacity-40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.1),rgba(255,255,255,0))]" />
      </div>

      {showTopBar && (
        <TopBar
          title={topBarTitle}
          showBackButton={showBackButton}
          onBack={onBack}
        />
      )}

      <main
        className={cn(
          "pb-24 md:pb-8",
          showTopBar && "pt-16",
          className
        )}
      >
        {children}
      </main>

      {showBottomNav && <BottomNav />}
    </div>
  );
}

