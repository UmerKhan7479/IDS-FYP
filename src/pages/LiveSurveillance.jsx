import React, { useState } from "react";
import { motion } from "framer-motion";
import { Activity, LayoutGrid, Grid3x3, Cpu } from "lucide-react";
import { CameraFeed } from "../components/live/CameraFeed";
import { CAMERAS } from "../data/mockData";
import { cn } from "../lib/utils";
import { pageTransition, staggerContainer, cardEntrance, springs } from "../lib/motion";

export default function LiveSurveillance() {
  const [columns, setColumns] = useState(2);

  return (
    <motion.div
      className="flex flex-col gap-4 max-w-7xl"
      variants={pageTransition}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      {/* ── Controls bar ──────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 28, delay: 0.05 }}
        className="flex items-center justify-between flex-wrap gap-3"
      >
        {/* AI inference status */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-soc bg-soc-surface border border-soc-border">
          <Cpu size={12} className="text-accent" />
          <span className="text-[11px] text-soc-muted">
            AI inference active on{" "}
            <span className="text-soc-text font-semibold">{CAMERAS.length}</span> streams
          </span>
          <span className="text-[10px] font-mono text-soc-muted border-l border-soc-border pl-2">
            yolo-incident-v3
          </span>
          <motion.div
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Activity size={11} className="text-success ml-1" />
          </motion.div>
        </div>

        {/* Grid toggle */}
        <div className="flex items-center gap-1 bg-soc-surface border border-soc-border rounded-soc p-1">
          {[
            { cols: 2, icon: LayoutGrid, id: "grid-2col-btn" },
            { cols: 3, icon: Grid3x3,   id: "grid-3col-btn" },
          ].map(({ cols, icon: Icon, id }) => (
            <motion.button
              key={cols}
              id={id}
              onClick={() => setColumns(cols)}
              whileTap={{ scale: 0.9, transition: springs.snappy }}
              title={`${cols}-column grid`}
              className={cn(
                "p-1.5 rounded transition-all duration-200",
                columns === cols
                  ? "bg-soc-elevated text-soc-text border border-soc-border"
                  : "text-soc-muted hover:text-soc-text hover:bg-soc-elevated"
              )}
            >
              <Icon size={14} />
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* ── Camera grid ───────────────────────────────────────────── */}
      <motion.div
        layout
        className={cn(
          "grid gap-4",
          columns === 2
            ? "grid-cols-1 sm:grid-cols-2"
            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        )}
        transition={{ type: "spring", stiffness: 220, damping: 26 }}
      >
        {CAMERAS.map((cam, i) => (
          <CameraFeed key={cam.id} camera={cam} index={i} />
        ))}
      </motion.div>
    </motion.div>
  );
}
