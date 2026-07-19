import React from "react";
import { cn } from "../../lib/utils";

export function Switch({ checked, onCheckedChange, className }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "relative inline-flex items-center rounded-full transition-colors shrink-0 border",
        checked
          ? "bg-critical border-critical/50"
          : "bg-soc-elevated border-soc-border",
        className
      )}
      style={{ height: "22px", width: "40px" }}
    >
      <span
        className="inline-block h-4 w-4 transform rounded-full bg-soc-text shadow transition-transform"
        style={{ transform: checked ? "translateX(20px)" : "translateX(3px)" }}
      />
    </button>
  );
}
