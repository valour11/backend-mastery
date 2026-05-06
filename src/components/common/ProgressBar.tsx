"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  className?: string;
  showLabel?: boolean;
  color?: "primary" | "accent" | "warning";
}

const colorMap = {
  primary: "bg-primary",
  accent: "bg-accent",
  warning: "bg-warning",
};

export function ProgressBar({ value, className, showLabel, color = "primary" }: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div className={cn("w-full", showLabel ? "h-3" : "h-2", "bg-surface-elevated rounded-full overflow-hidden", className)}>
      <motion.div
        className={cn("h-full rounded-full", colorMap[color])}
        initial={{ width: 0 }}
        animate={{ width: `${clampedValue}%` }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      {showLabel && (
        <div className="flex justify-center">
          <span className="text-xs font-medium text-foreground drop-shadow-sm">
            {Math.round(clampedValue)}%
          </span>
        </div>
      )}
    </div>
  );
}
