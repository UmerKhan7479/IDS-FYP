import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navigate, useOutlet, useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { EventBottomSheet } from "./EventBottomSheet";
import { useAuth } from "../../context/AuthContext";
import { ToastContainer } from "../ui/ToastContainer";
import { VideoEvidenceModal } from "../incidents/VideoEvidenceModal";
import { pageTransition } from "../../lib/motion";

const PAGE_META = {
  "/overview":  { title: "Overview",          subtitle: "Live snapshot of your surveillance network" },
  "/live":      { title: "Live Surveillance",  subtitle: "Real-time feeds with AI incident overlays" },
  "/incidents": { title: "Incident Analytics", subtitle: "Historical detections across all cameras" },
  "/settings":  { title: "Configuration",      subtitle: "Cameras, thresholds, and alert routing" },
};

export function DashboardLayout() {
  const { user } = useAuth();
  const location = useLocation();
  const outlet = useOutlet();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  const meta = PAGE_META[location.pathname] || { title: "IDS" };

  return (
    <div className="flex min-h-screen bg-soc-bg">
      {/* ── Sidebar (desktop static / mobile Framer drawer) ──────── */}
      <Sidebar
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* ── Main content column ──────────────────────────────────── */}
      <div className="flex-1 min-w-0 flex flex-col">
        <Header
          title={meta.title}
          subtitle={meta.subtitle}
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* Page content — key on pathname triggers exit+enter animation */}
        <main
          className="flex-1 overflow-y-auto"
          style={{ padding: "var(--space-page)", paddingBottom: "calc(var(--space-page) + 56px)" }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={location.pathname} className="min-h-full">
              {outlet}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* ── Mobile bottom sheet event feed ───────────────────────── */}
      <EventBottomSheet />

      {/* ── Global overlays ──────────────────────────────────────── */}
      <ToastContainer />
      <VideoEvidenceModal />
    </div>
  );
}
