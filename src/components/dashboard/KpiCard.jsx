import React from "react";
import { motion } from "framer-motion";
import { cardEntrance, cardHover, cardTap } from "../../lib/motion";
import { cn } from "../../lib/utils";

export function KpiCard({ icon: Icon, label, value, delta, deltaTone = "success", tint = "accent" }) {
  const tints = {
    accent:   "bg-accent/10   border border-accent/20   text-blue-300",
    critical: "bg-critical/10 border border-critical/20 text-red-300",
    success:  "bg-success/10  border border-success/20  text-green-300",
    warning:  "bg-warning/10  border border-warning/20  text-yellow-300",
  };

  const deltaColors = {
    success:  "text-green-400",
    critical: "text-red-400",
    muted:    "text-soc-muted",
  };

  return (
    <motion.div
      variants={cardEntrance}
      whileHover={cardHover}
      whileTap={cardTap}
      className={cn(
        "bg-soc-surface border border-soc-border rounded-soc shadow-soc-card p-5 cursor-default",
        "will-change-transform"
      )}
      style={{ originX: 0.5, originY: 0.5 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-fluid-xs text-soc-muted uppercase tracking-widest font-medium leading-tight">
            {label}
          </p>
          <p className="text-fluid-kpi font-bold text-soc-text mt-2 tracking-tight leading-none">
            {value}
          </p>
        </div>
        <motion.div
          className={cn(
            "w-10 h-10 rounded-soc flex items-center justify-center shrink-0",
            tints[tint] || tints.accent
          )}
          whileHover={{ rotate: [0, -8, 6, 0], transition: { duration: 0.4 } }}
        >
          <Icon size={17} strokeWidth={1.8} />
        </motion.div>
      </div>
      {delta && (
        <p
          className={cn(
            "text-fluid-xs mt-3 font-medium",
            deltaColors[deltaTone] || deltaColors.muted
          )}
        >
          {delta}
        </p>
      )}
    </motion.div>
  );
}
