import React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";

export function Select({ value, onChange, options, className }) {
  return (
    <div className={cn("relative", className)}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "appearance-none w-full text-sm pl-3 pr-8 py-2 rounded-soc",
          "border border-soc-border bg-soc-elevated text-soc-text",
          "cursor-pointer focus:outline-none focus:ring-1 focus:ring-critical/40 focus:border-critical/50",
          "transition-all duration-200 [color-scheme:dark]"
        )}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-soc-elevated text-soc-text">
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={14}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-soc-muted"
      />
    </div>
  );
}
