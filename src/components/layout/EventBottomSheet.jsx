import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronUp,
  ChevronDown,
  Play,
  ShieldOff,
} from "lucide-react";
import { Badge } from "../ui/badge";
import { RECENT_ACTIVITY, INCIDENTS } from "../../data/mockData";
import { useNotifications } from "../../context/NotificationContext";
import videoAssets from "../../data/videoAssets";
import { cn } from "../../lib/utils";
import { sheetVariants, listItem, staggerContainer, springs } from "../../lib/motion";

const TONE_MAP = {
  Critical: "critical",
  High:     "high",
  Medium:   "medium",
  Low:      "low",
  Info:     "info",
};

export function EventBottomSheet() {
  const [open, setOpen] = useState(false);
  const { openEvidenceModal } = useNotifications();

  const recentCount   = RECENT_ACTIVITY.length;
  const criticalCount = RECENT_ACTIVITY.filter((a) => a.severity === "Critical").length;

  return (
    <>
      {/* ── Framer backdrop ───────────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[33] bg-black/50 backdrop-blur-sm md:hidden"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* ── Pull-up Sheet ──────────────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="bottom-sheet"
            variants={sheetVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="fixed bottom-0 left-0 right-0 z-[35] bg-soc-surface border-t border-soc-border rounded-t-[14px] max-h-[72vh] flex flex-col md:hidden shadow-[0_-8px_32px_rgba(0,0,0,0.5)]"
          >
            {/* Drag handle */}
            <div className="flex justify-center pt-2 shrink-0">
              <div className="w-8 h-1 rounded-full bg-soc-border" />
            </div>

            {/* Sheet header */}
            <button
              onClick={() => setOpen(false)}
              className="w-full flex items-center justify-between px-5 py-3 border-b border-soc-border shrink-0 hover:bg-soc-elevated transition-colors"
            >
              <div className="flex items-center gap-2">
                <motion.span
                  className="w-1 h-1 rounded-full bg-critical"
                  animate={{ scale: [1, 1.8, 1], opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                />
                <span className="text-xs font-semibold text-soc-text">Recent Events</span>
                <span className="px-1.5 py-0.5 rounded-full bg-soc-elevated border border-soc-border text-[10px] font-mono text-soc-muted">
                  {recentCount}
                </span>
                {criticalCount > 0 && (
                  <motion.span
                    layout
                    className="px-1.5 py-0.5 rounded-full bg-critical/10 border border-critical/30 text-[10px] font-semibold text-red-300"
                  >
                    {criticalCount} critical
                  </motion.span>
                )}
              </div>
              <ChevronDown size={15} className="text-soc-muted" />
            </button>

            {/* Event list */}
            <div className="flex-1 overflow-y-auto px-4 py-2">
              {RECENT_ACTIVITY.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 gap-3 text-center">
                  <div className="w-12 h-12 rounded-full bg-soc-elevated border border-soc-border flex items-center justify-center">
                    <ShieldOff size={20} className="text-soc-muted opacity-50" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-soc-text">No events detected</p>
                    <p className="text-xs text-soc-muted mt-1">All cameras reporting normal activity</p>
                  </div>
                </div>
              ) : (
                <motion.ul
                  className="flex flex-col divide-y divide-soc-border"
                  variants={staggerContainer(0.06, 0.05)}
                  initial="hidden"
                  animate="show"
                >
                  {RECENT_ACTIVITY.map((item) => {
                    const hasIncident = item.incidentId != null;
                    const incident    = hasIncident ? INCIDENTS.find((inc) => inc.id === item.incidentId) : null;
                    const videoUrl    = incident ? videoAssets[incident.videoKey] : null;

                    return (
                      <motion.li
                        key={item.id}
                        variants={listItem}
                        onClick={() => {
                          if (hasIncident) {
                            openEvidenceModal(item.incidentId);
                            setOpen(false);
                          }
                        }}
                        whileHover={hasIncident ? { x: 4, borderLeftColor: "#E74C3C", transition: springs.snappy } : {}}
                        className={cn(
                          "flex items-start justify-between gap-3 py-3 first:pt-2 last:pb-2",
                          "border-l-2 border-l-transparent rounded-soc px-2 -mx-2",
                          hasIncident && "cursor-pointer"
                        )}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          {hasIncident && videoUrl && (
                            <div className="relative w-10 h-10 rounded-soc overflow-hidden bg-soc-bg shrink-0 border border-soc-border">
                              <video src={videoUrl} preload="metadata" muted playsInline className="w-full h-full object-cover opacity-70" />
                              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                <Play size={9} className="text-white fill-white" />
                              </div>
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-xs text-soc-text leading-tight font-medium truncate">{item.text}</p>
                            <p className="text-[10px] text-soc-muted mt-1 font-mono">{item.time}</p>
                          </div>
                        </div>
                        <Badge tone={TONE_MAP[item.severity]} className="shrink-0 mt-0.5">
                          {item.severity}
                        </Badge>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Collapsed handle tab ──────────────────────────────────── */}
      <AnimatePresence>
        {!open && (
          <motion.div
            key="sheet-handle"
            initial={{ y: 48 }}
            animate={{ y: 0 }}
            exit={{ y: 48 }}
            transition={springs.gentle}
            onClick={() => setOpen(true)}
            role="button"
            aria-label="Show recent events"
            className="fixed bottom-0 left-0 right-0 z-[34] h-12 bg-soc-surface border-t border-soc-border rounded-t-xl flex items-center justify-center gap-3 cursor-pointer md:hidden hover:bg-soc-elevated transition-colors"
          >
            <div className="w-8 h-0.5 rounded-full bg-soc-border absolute top-2 left-1/2 -translate-x-1/2" />
            <motion.span
              className="w-1.5 h-1.5 rounded-full bg-critical"
              animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
            <span className="text-[11px] font-medium text-soc-muted">Recent Events</span>
            {criticalCount > 0 && (
              <span className="text-[10px] font-semibold text-red-300 bg-critical/10 px-1.5 py-0.5 rounded-full border border-critical/20">
                {criticalCount}
              </span>
            )}
            <ChevronUp size={12} className="text-soc-muted" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
