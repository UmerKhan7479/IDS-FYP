import React from "react";
import { cn } from "../../lib/utils";

export const Input = React.forwardRef(function Input({ className, ...props }, ref) {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full text-sm px-3 py-2 rounded-soc border border-soc-border",
        "bg-soc-elevated text-soc-text placeholder:text-soc-muted",
        "focus:outline-none focus:ring-1 focus:ring-critical/40 focus:border-critical/50 transition-all duration-200",
        // Date input — ensure text stays visible
        "[color-scheme:dark]",
        className
      )}
      {...props}
    />
  );
});
