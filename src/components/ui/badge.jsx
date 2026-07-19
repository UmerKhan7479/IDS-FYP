import React from "react";
import { cn } from "../../lib/utils";

const TONES = {
  critical: "bg-critical/10 text-red-300    border border-critical/30",
  high:     "bg-warning/10  text-yellow-300 border border-warning/30",
  medium:   "bg-warning/10  text-yellow-300 border border-warning/30",
  low:      "bg-accent/10   text-blue-300   border border-accent/30",
  info:     "bg-soc-elevated text-soc-muted  border border-soc-border",
  success:  "bg-success/10  text-green-300  border border-success/30",
};

export function Badge({ tone = "info", className, children, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full",
        TONES[tone] || TONES.info,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
