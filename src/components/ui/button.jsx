import React from "react";
import { cn } from "../../lib/utils";

const VARIANTS = {
  primary:     "bg-soc-elevated text-soc-text border border-soc-border hover:bg-soc-border",
  accent:      "bg-accent text-white border border-accent hover:opacity-90",
  outline:     "bg-transparent text-soc-text border border-soc-border hover:bg-soc-elevated",
  ghost:       "bg-transparent text-soc-muted hover:bg-soc-elevated border border-transparent",
  destructive: "bg-critical/10 text-red-300 border border-critical/30 hover:bg-critical/20",
  critical:    "bg-critical text-white border border-critical hover:bg-red-500",
};

const SIZES = {
  sm: "text-xs px-2.5 py-1.5 gap-1.5",
  md: "text-sm px-3.5 py-2 gap-2",
  lg: "text-sm px-5 py-2.5 gap-2",
};

export function Button({ className, variant = "primary", size = "md", ...props }) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-soc font-medium transition-all duration-200",
        "disabled:opacity-40 disabled:pointer-events-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-critical/40",
        VARIANTS[variant],
        SIZES[size],
        className
      )}
      {...props}
    />
  );
}
