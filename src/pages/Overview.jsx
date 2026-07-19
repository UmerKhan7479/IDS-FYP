import React from "react";
import { motion } from "framer-motion";
import { Video, ShieldAlert, HeartPulse, TrendingUp } from "lucide-react";
import { KpiCard } from "../components/dashboard/KpiCard";
import { ActivityFeed } from "../components/dashboard/ActivityFeed";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { CAMERAS, INCIDENTS } from "../data/mockData";
import {
  staggerContainer,
  cardEntrance,
  cardHover,
  cardTap,
  pageTransition,
} from "../lib/motion";

export default function Overview() {
  const activeCameras  = CAMERAS.length;
  const criticalToday  = INCIDENTS.filter(
    (i) => i.date === "2026-07-10" && i.severity === "Critical"
  ).length;

  return (
    <motion.div
      className="flex flex-col gap-5 max-w-7xl"
      variants={pageTransition}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      {/* ── KPI Row — staggered entrance ────────────────────────── */}
      <motion.div
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 kpi-row"
        variants={staggerContainer(0.09, 0.05)}
        initial="hidden"
        animate="show"
      >
        <KpiCard
          icon={Video}
          label="Active cameras"
          value={activeCameras}
          delta="+1 vs last week"
          tint="accent"
        />
        <KpiCard
          icon={ShieldAlert}
          label="Critical alerts today"
          value={criticalToday}
          delta="2 unresolved"
          deltaTone="critical"
          tint="critical"
        />
        <KpiCard
          icon={HeartPulse}
          label="System health"
          value="99.2%"
          delta="All edge nodes online"
          tint="success"
        />
        <KpiCard
          icon={TrendingUp}
          label="Avg. confidence"
          value="84%"
          delta="+3pts this month"
          tint="accent"
        />
      </motion.div>

      {/* ── Main Grid: Camera Status + Activity Feed ─────────────── */}
      <div className="flex flex-col lg:flex-row gap-5 lg:gap-6 items-start">
        {/* Camera status card */}
        <motion.div
          className="flex-1 min-w-0 w-full"
          variants={cardEntrance}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.38 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Camera Status</CardTitle>
              <CardDescription>Snapshot of every connected source</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col divide-y divide-soc-border">
                {CAMERAS.map((cam, i) => (
                  <motion.div
                    key={cam.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.45 + i * 0.07, type: "spring", stiffness: 300, damping: 28 }}
                    whileHover={{ x: 3, backgroundColor: "rgba(24,28,35,0.7)", transition: { type: "spring", stiffness: 400, damping: 30 } }}
                    className="flex items-center justify-between py-3 first:pt-0 last:pb-0 rounded-soc px-1 -mx-1 cursor-default"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={
                          cam.status === "critical"
                            ? "w-2 h-2 rounded-full bg-critical animate-pulse shrink-0"
                            : cam.status === "warning"
                            ? "w-2 h-2 rounded-full bg-warning animate-pulse shrink-0"
                            : "w-2 h-2 rounded-full bg-success shrink-0"
                        }
                      />
                      <div className="min-w-0">
                        <p className="text-fluid-sm text-soc-text font-medium truncate">{cam.name}</p>
                        <p className="text-[10px] text-soc-muted font-mono truncate">
                          {cam.id} · {cam.location}
                        </p>
                      </div>
                    </div>
                    <Badge
                      tone={cam.status === "critical" ? "critical" : cam.status === "warning" ? "medium" : "success"}
                      className="shrink-0 ml-2"
                    >
                      {cam.status === "normal" ? "Normal" : cam.alertType}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Activity feed sidebar */}
        <motion.div
          className="w-full lg:w-[320px] xl:w-[360px] shrink-0"
          variants={cardEntrance}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.42 }}
        >
          <ActivityFeed />
        </motion.div>
      </div>
    </motion.div>
  );
}
