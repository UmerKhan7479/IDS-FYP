import React, { createContext, useContext } from "react";
import { cn } from "../../lib/utils";

const TabsCtx = createContext(null);

export function Tabs({ value, onValueChange, className, children }) {
  return (
    <TabsCtx.Provider value={{ value, onValueChange }}>
      <div className={className}>{children}</div>
    </TabsCtx.Provider>
  );
}

export function TabsList({ className, children }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 bg-soc-elevated border border-soc-border rounded-soc p-1",
        className
      )}
    >
      {children}
    </div>
  );
}

export function TabsTrigger({ value: tabValue, children, className }) {
  const { value, onValueChange } = useContext(TabsCtx);
  const active = value === tabValue;
  return (
    <button
      onClick={() => onValueChange(tabValue)}
      className={cn(
        "text-xs px-3 py-1.5 rounded font-medium transition-all duration-200",
        active
          ? "bg-soc-bg text-soc-text border border-soc-border shadow-sm"
          : "text-soc-muted hover:text-soc-text hover:bg-soc-bg/50",
        className
      )}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value: tabValue, children, className }) {
  const { value } = useContext(TabsCtx);
  if (value !== tabValue) return null;
  return <div className={className}>{children}</div>;
}
