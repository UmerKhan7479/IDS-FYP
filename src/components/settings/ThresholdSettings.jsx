import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/card";
import { Slider } from "../ui/slider";
import { DEFAULT_THRESHOLDS } from "../../data/mockData";

export function ThresholdSettings() {
  const [thresholds, setThresholds] = useState(DEFAULT_THRESHOLDS);

  const update = (key, val) => setThresholds((prev) => ({ ...prev, [key]: val }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI confidence thresholds</CardTitle>
        <CardDescription>Minimum model confidence required before an incident is flagged and routed.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
          {Object.entries(thresholds).map(([key, val]) => (
            <div key={key} className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-fluid-sm text-soc-text font-medium">{key}</span>
                <span className="text-sm font-mono text-accent font-bold">{val}%</span>
              </div>
              <Slider value={val} onChange={(v) => update(key, v)} />
              <p className="text-[11px] text-soc-muted">
                {val >= 85 ? "Fewer alerts, higher precision" : val <= 60 ? "More alerts, higher recall" : "Balanced sensitivity"}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
