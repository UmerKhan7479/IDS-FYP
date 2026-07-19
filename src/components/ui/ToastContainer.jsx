import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Flame, ShieldAlert, Eye, Info, Footprints } from "lucide-react";
import { useNotifications } from "../../context/NotificationContext";
import { cn } from "../../lib/utils";
import { toastVariants, springs } from "../../lib/motion";

const SEVERITY_STYLES = {
  Critical: {
    leftBorder: "border-l-critical",
    iconBg:     "bg-critical/15 text-red-300",
    icon:       Flame,
    label:      "text-red-300",
  },
  High: {
    leftBorder: "border-l-warning",
    iconBg:     "bg-warning/15 text-yellow-300",
    icon:       Footprints,
    label:      "text-yellow-300",
  },
  Medium: {
    leftBorder: "border-l-warning",
    iconBg:     "bg-warning/10 text-yellow-300",
    icon:       Eye,
    label:      "text-yellow-300",
  },
  Low: {
    leftBorder: "border-l-accent",
    iconBg:     "bg-accent/10 text-blue-300",
    icon:       Eye,
    label:      "text-blue-300",
  },
  Info: {
    leftBorder: "border-l-soc-border",
    iconBg:     "bg-soc-elevated text-soc-muted",
    icon:       Info,
    label:      "text-soc-muted",
  },
};

export function ToastContainer() {
  const { toasts, dismissToast, openEvidenceModal } = useNotifications();

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const style = SEVERITY_STYLES[toast.severity] || SEVERITY_STYLES.Info;
          const Icon  = style.icon;

          return (
            <motion.div
              key={toast.id}
              variants={toastVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              layout
              onClick={() => {
                if (toast.incidentId) openEvidenceModal(toast.incidentId);
                dismissToast(toast.id);
              }}
              whileHover={{ scale: 1.02, y: -2, transition: springs.snappy }}
              className={cn(
                "pointer-events-auto cursor-pointer p-4 rounded-soc",
                "bg-soc-surface border border-soc-border border-l-4",
                "shadow-[0_8px_32px_rgba(0,0,0,0.6)]",
                "flex items-start gap-3",
                style.leftBorder
              )}
            >
              <motion.div
                initial={{ scale: 0.6, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={springs.snappy}
                className={cn("p-1.5 rounded-soc shrink-0", style.iconBg)}
              >
                <Icon size={15} strokeWidth={1.8} />
              </motion.div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className={cn("text-[10px] font-bold uppercase tracking-widest", style.label)}>
                    {toast.severity} Alert
                  </span>
                  <span className="text-[10px] text-soc-muted font-mono">Just now</span>
                </div>
                <p className="text-xs font-medium text-soc-text mt-0.5 leading-snug">
                  {toast.text}
                </p>
                {toast.incidentId && (
                  <span className="text-[10px] text-accent font-medium mt-1 inline-block hover:underline">
                    View evidence →
                  </span>
                )}
              </div>

              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  dismissToast(toast.id);
                }}
                whileHover={{ scale: 1.15, transition: springs.snappy }}
                whileTap={{ scale: 0.85 }}
                className="p-1 rounded hover:bg-soc-elevated text-soc-muted hover:text-soc-text transition-colors shrink-0"
              >
                <X size={13} />
              </motion.button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
