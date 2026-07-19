import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, ShieldOff } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { RECENT_ACTIVITY, INCIDENTS } from "../../data/mockData";
import { useNotifications } from "../../context/NotificationContext";
import videoAssets from "../../data/videoAssets";
import { cn } from "../../lib/utils";
import { listItem, staggerContainer, springs } from "../../lib/motion";

const TONE_MAP = {
  Critical: "critical",
  High:     "high",
  Medium:   "medium",
  Low:      "low",
  Info:     "info",
};

// ── Live pulse dot ────────────────────────────────────────────────────────────
function LiveDot() {
  return (
    <div className="flex items-center gap-1.5">
      {/* Inner solid dot */}
      <span className="relative flex h-2 w-2">
        <motion.span
          className="absolute inline-flex h-full w-full rounded-full bg-critical"
          animate={{ scale: [1, 1.9, 1], opacity: [0.8, 0, 0.8] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-critical" />
      </span>
      <span className="text-[10px] font-mono text-soc-muted">LIVE</span>
    </div>
  );
}

// ── Empty state ───────────────────────────────────────────────────────────────
function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 220, damping: 26 }}
      className="flex flex-col items-center justify-center py-12 gap-4 text-center"
    >
      <div className="relative">
        <div className="w-14 h-14 rounded-full bg-soc-elevated border border-soc-border flex items-center justify-center">
          <ShieldOff size={22} className="text-soc-muted" strokeWidth={1.5} />
        </div>
        <div className="absolute inset-0 rounded-full border border-soc-border scale-125 opacity-30" />
      </div>
      <div>
        <p className="text-sm font-semibold text-soc-text">No events detected</p>
        <p className="text-xs text-soc-muted mt-1 leading-relaxed max-w-[180px] mx-auto">
          All cameras reporting normal activity across the network
        </p>
      </div>
      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-success/10 border border-success/20">
        <motion.span
          className="w-1.5 h-1.5 rounded-full bg-success"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="text-[11px] font-medium text-green-400">System nominal</span>
      </div>
    </motion.div>
  );
}

export function ActivityFeed() {
  const { openEvidenceModal } = useNotifications();

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="flex items-center justify-between flex-row shrink-0">
        <div>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest events across the network</CardDescription>
        </div>
        <LiveDot />
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto pt-3">
        {RECENT_ACTIVITY.length === 0 ? (
          <EmptyState />
        ) : (
          <motion.ul
            className="flex flex-col divide-y divide-soc-border"
            variants={staggerContainer(0.07, 0.1)}
            initial="hidden"
            animate="show"
          >
            <AnimatePresence initial={false}>
              {RECENT_ACTIVITY.map((item) => {
                const hasIncident = item.incidentId != null;
                const incident = hasIncident
                  ? INCIDENTS.find((inc) => inc.id === item.incidentId)
                  : null;
                const videoUrl = incident ? videoAssets[incident.videoKey] : null;

                return (
                  <motion.li
                    key={item.id}
                    variants={listItem}
                    layout
                    exit="exit"
                    onClick={() => {
                      if (hasIncident) openEvidenceModal(item.incidentId);
                    }}
                    whileHover={
                      hasIncident
                        ? {
                            x: 4,
                            backgroundColor: "rgba(24,28,35,0.9)",
                            borderLeftColor: "#E74C3C",
                            transition: springs.snappy,
                          }
                        : {}
                    }
                    className={cn(
                      "flex items-start justify-between gap-3 py-3 first:pt-1 last:pb-0",
                      "border-l-2 border-l-transparent rounded-soc px-2 -mx-2",
                      hasIncident && "cursor-pointer"
                    )}
                    style={{ willChange: "transform" }}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      {/* Video thumbnail */}
                      {hasIncident && videoUrl && (
                        <motion.div
                          className="relative w-11 h-11 rounded-soc overflow-hidden bg-soc-bg shrink-0 border border-soc-border"
                          whileHover={{ scale: 1.08, transition: springs.snappy }}
                        >
                          <video
                            src={videoUrl}
                            preload="metadata"
                            muted
                            playsInline
                            className="w-full h-full object-cover opacity-75"
                          />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <Play size={10} className="text-white fill-white opacity-80" />
                          </div>
                        </motion.div>
                      )}

                      {/* No-incident dot placeholder */}
                      {!hasIncident && (
                        <div className="w-11 h-11 rounded-soc bg-soc-elevated border border-soc-border flex items-center justify-center shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-soc-muted" />
                        </div>
                      )}

                      <div className="min-w-0">
                        <p className="text-fluid-xs text-soc-text leading-snug font-medium">
                          {item.text}
                        </p>
                        <p className="text-[10px] text-soc-muted mt-1 font-mono">{item.time}</p>
                      </div>
                    </div>

                    <Badge tone={TONE_MAP[item.severity]} className="shrink-0 mt-0.5">
                      {item.severity}
                    </Badge>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>
        )}
      </CardContent>
    </Card>
  );
}
