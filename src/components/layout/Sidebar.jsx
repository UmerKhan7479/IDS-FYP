import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  Video,
  BarChart3,
  Settings,
  ShieldAlert,
  X,
  Wifi,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { sidebarVariants, springs } from "../../lib/motion";

const NAV_ITEMS = [
  { to: "/overview",  label: "Overview",          icon: LayoutGrid, end: true },
  { to: "/live",      label: "Live Surveillance",  icon: Video },
  { to: "/incidents", label: "Incident Analytics", icon: BarChart3 },
  { to: "/settings",  label: "Configuration",      icon: Settings },
];

function SidebarContent({ onClose }) {
  return (
    <>
      {/* ── Logo ──────────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-4 h-14 border-b border-soc-border shrink-0">
        <div className="flex items-center gap-2.5">
          <motion.div
            className="w-7 h-7 rounded-soc bg-critical/10 border border-critical/30 flex items-center justify-center"
            whileHover={{ rotate: [0, -8, 6, 0], transition: { duration: 0.4 } }}
          >
            <ShieldAlert size={14} className="text-critical" />
          </motion.div>
          <div className="leading-tight">
            <span className="font-bold text-sm tracking-tight text-soc-text">IDS</span>
            <span className="block text-[9px] font-mono text-soc-muted tracking-widest uppercase">
              SOC Console
            </span>
          </div>
        </div>
        {onClose && (
          <motion.button
            onClick={onClose}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            transition={springs.snappy}
            className="lg:hidden p-1.5 rounded-soc hover:bg-soc-elevated text-soc-muted hover:text-soc-text transition-colors"
          >
            <X size={15} />
          </motion.button>
        )}
      </div>

      {/* ── Navigation ─────────────────────────────────────────── */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5 overflow-y-auto">
        <p className="text-[9px] font-bold uppercase tracking-widest text-soc-muted px-3 mb-2">
          Navigation
        </p>
        {NAV_ITEMS.map((item, i) => (
          <motion.div
            key={item.to}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 28, delay: 0.06 + i * 0.05 }}
          >
            <NavLink
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-2.5 px-3 py-2.5 rounded-soc text-xs font-medium transition-all duration-200 group relative",
                  isActive
                    ? "bg-soc-elevated text-soc-text border border-soc-border"
                    : "text-soc-muted hover:text-soc-text hover:bg-soc-elevated"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <AnimatePresence>
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute left-0 inset-y-2 w-0.5 bg-critical rounded-r-full"
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        exit={{ scaleY: 0 }}
                        transition={springs.snappy}
                      />
                    )}
                  </AnimatePresence>
                  <item.icon
                    size={15}
                    strokeWidth={isActive ? 2.5 : 1.8}
                    className={isActive ? "text-critical" : "text-soc-muted group-hover:text-soc-text"}
                  />
                  {item.label}
                </>
              )}
            </NavLink>
          </motion.div>
        ))}
      </nav>

      {/* ── Status Footer ──────────────────────────────────────── */}
      <div className="px-4 py-4 border-t border-soc-border shrink-0">
        <div className="flex items-center gap-2 text-[10px] text-soc-muted">
          <motion.div
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Wifi size={11} className="text-success" />
          </motion.div>
          <span className="text-success font-medium">All systems operational</span>
        </div>
        <p className="text-[9px] text-soc-muted mt-1 font-mono">
          yolo-incident-v3 · inference active
        </p>
      </div>
    </>
  );
}

export function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      {/* ── Desktop sidebar (always visible ≥ lg) ─────────────── */}
      <aside className="hidden lg:flex flex-col w-56 shrink-0 h-screen sticky top-0 bg-soc-surface border-r border-soc-border">
        <SidebarContent />
      </aside>

      {/* ── Mobile: Framer Motion drawer + backdrop ────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="sidebar-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 z-[39] bg-black/65 backdrop-blur-sm lg:hidden"
              onClick={onClose}
              aria-hidden="true"
            />

            {/* Drawer */}
            <motion.div
              key="sidebar-drawer"
              variants={sidebarVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="fixed inset-y-0 left-0 z-40 w-60 bg-soc-surface border-r border-soc-border flex flex-col lg:hidden"
              aria-label="Navigation menu"
            >
              <SidebarContent onClose={onClose} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
