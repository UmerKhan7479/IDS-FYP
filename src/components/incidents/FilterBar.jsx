import React from "react";
import { Filter, X, Download } from "lucide-react";
import { Select } from "../ui/select";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

export function FilterBar({ filters, setFilters, onExport, resultCount }) {
  const clear = () => setFilters({ severity: "All", type: "All", date: "" });
  const hasFilters = filters.severity !== "All" || filters.type !== "All" || filters.date;

  return (
    <div className="flex flex-wrap items-center gap-2.5 px-4 py-3 border-b border-soc-border bg-soc-elevated/50">
      <div className="flex items-center gap-1.5 text-[11px] text-soc-muted font-medium">
        <Filter size={12} />
        Filters
      </div>

      <Select
        value={filters.severity}
        onChange={(v) => setFilters((f) => ({ ...f, severity: v }))}
        options={["All", "Critical", "High", "Medium", "Low"].map((s) => ({
          value: s,
          label: `Severity: ${s}`,
        }))}
        className="w-36 sm:w-40"
      />
      <Select
        value={filters.type}
        onChange={(v) => setFilters((f) => ({ ...f, type: v }))}
        options={["All", "Fire", "Intrusion", "Violence", "Loitering"].map((s) => ({
          value: s,
          label: `Type: ${s}`,
        }))}
        className="w-36 sm:w-40"
      />
      <Input
        type="date"
        value={filters.date}
        onChange={(e) => setFilters((f) => ({ ...f, date: e.target.value }))}
        className="w-36 sm:w-40"
      />

      {hasFilters && (
        <button
          onClick={clear}
          className="flex items-center gap-1 text-[11px] text-soc-muted hover:text-soc-text transition-colors"
        >
          <X size={12} /> Clear
        </button>
      )}

      <span className="text-[11px] text-soc-muted ml-auto hidden sm:block font-mono">
        {resultCount} record{resultCount !== 1 ? "s" : ""}
      </span>

      <Button variant="outline" size="sm" onClick={onExport}>
        <Download size={12} /> Export CSV
      </Button>
    </div>
  );
}
