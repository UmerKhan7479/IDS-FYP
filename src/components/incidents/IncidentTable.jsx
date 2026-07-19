import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, ArrowDown, ArrowUpDown, ShieldOff } from "lucide-react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { FilterBar } from "./FilterBar";
import { INCIDENTS } from "../../data/mockData";
import { useNotifications } from "../../context/NotificationContext";
import { listItem, staggerContainer, springs } from "../../lib/motion";

const TONE_MAP = { Critical: "critical", High: "high", Medium: "medium", Low: "low" };

const COLUMNS = [
  { key: "date",     label: "Date" },
  { key: "time",     label: "Time" },
  { key: "camera",   label: "Camera location" },
  { key: "type",     label: "Incident type" },
  { key: "severity", label: "Severity" },
];

function toCSV(rows) {
  const header = COLUMNS.map((c) => c.label).join(",");
  const body = rows.map((r) => COLUMNS.map((c) => `"${r[c.key]}"`).join(",")).join("\n");
  return `${header}\n${body}`;
}

function EmptyState({ hasFilters }) {
  return (
    <motion.tr
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <td colSpan={6}>
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 10 }}
          animate={{ opacity: 1, scale: 1,    y: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 26 }}
          className="flex flex-col items-center justify-center py-16 gap-4 text-center"
        >
          <div className="relative">
            <div className="w-14 h-14 rounded-full bg-soc-elevated border border-soc-border flex items-center justify-center">
              <ShieldOff size={22} className="text-soc-muted" strokeWidth={1.5} />
            </div>
            <div className="absolute inset-0 rounded-full border border-soc-border scale-125 opacity-20" />
          </div>
          <div>
            <p className="text-sm font-semibold text-soc-text">
              {hasFilters ? "No matching incidents" : "No events detected"}
            </p>
            <p className="text-xs text-soc-muted mt-1 leading-relaxed max-w-[220px] mx-auto">
              {hasFilters
                ? "Try adjusting the severity, type, or date filters above"
                : "All cameras reporting normal activity across the network"}
            </p>
          </div>
          {!hasFilters && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-success/10 border border-success/20">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-success"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-[11px] font-medium text-green-400">System nominal</span>
            </div>
          )}
        </motion.div>
      </td>
    </motion.tr>
  );
}

export function IncidentTable() {
  const [filters, setFilters] = useState({ severity: "All", type: "All", date: "" });
  const [sort,    setSort]    = useState({ key: "date", dir: "desc" });
  const { openEvidenceModal } = useNotifications();

  const hasFilters = filters.severity !== "All" || filters.type !== "All" || !!filters.date;

  const rows = useMemo(() => {
    let data = INCIDENTS.filter(
      (i) =>
        (filters.severity === "All" || i.severity === filters.severity) &&
        (filters.type     === "All" || i.type     === filters.type)     &&
        (!filters.date || i.date === filters.date)
    );
    data = [...data].sort((a, b) => {
      const dir = sort.dir === "asc" ? 1 : -1;
      if (a[sort.key] < b[sort.key]) return -1 * dir;
      if (a[sort.key] > b[sort.key]) return  1 * dir;
      return 0;
    });
    return data;
  }, [filters, sort]);

  const toggleSort = (key) => {
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" }
    );
  };

  const handleExport = () => {
    const blob = new Blob([toCSV(rows)], { type: "text/csv" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href     = url;
    a.download = "incident-report.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Card className="overflow-hidden">
      <FilterBar
        filters={filters}
        setFilters={setFilters}
        onExport={handleExport}
        resultCount={rows.length}
      />

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          {/* ── Header ────────────────────────────────────────── */}
          <thead>
            <tr className="bg-soc-elevated border-b border-soc-border">
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-soc-muted select-none"
                >
                  <motion.button
                    onClick={() => toggleSort(col.key)}
                    whileHover={{ x: 1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={springs.snappy}
                    className="flex items-center gap-1 hover:text-soc-text transition-colors"
                  >
                    {col.label}
                    {sort.key === col.key ? (
                      sort.dir === "asc"
                        ? <ArrowUp size={10} className="text-critical" />
                        : <ArrowDown size={10} className="text-critical" />
                    ) : (
                      <ArrowUpDown size={10} className="opacity-30" />
                    )}
                  </motion.button>
                </th>
              ))}
              <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-soc-muted">
                Confidence
              </th>
            </tr>
          </thead>

          {/* ── Body ──────────────────────────────────────────── */}
          <tbody>
            {rows.length === 0 ? (
              <EmptyState hasFilters={hasFilters} />
            ) : (
              <AnimatePresence initial={false}>
                {rows.map((row, i) => (
                  <motion.tr
                    key={row.id}
                    layout
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4, transition: { duration: 0.15 } }}
                    transition={{ type: "spring", stiffness: 300, damping: 28, delay: i * 0.03 }}
                    onClick={() => openEvidenceModal(row)}
                    whileHover={{
                      backgroundColor: "rgba(24,28,35,0.65)",
                      x: 2,
                      transition: springs.snappy,
                    }}
                    className="border-b border-soc-border last:border-0 cursor-pointer"
                    style={{ willChange: "transform" }}
                  >
                    <td className="px-4 py-3 text-soc-muted font-mono text-[11px]">{row.date}</td>
                    <td className="px-4 py-3 text-soc-muted font-mono text-[11px]">{row.time}</td>
                    <td className="px-4 py-3 text-fluid-xs text-soc-text">{row.camera}</td>
                    <td className="px-4 py-3 text-fluid-xs text-soc-text">{row.type}</td>
                    <td className="px-4 py-3">
                      <Badge tone={TONE_MAP[row.severity]}>{row.severity}</Badge>
                    </td>
                    <td className="px-4 py-3 text-[11px] font-mono text-soc-muted">
                      {row.confidence}%
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
