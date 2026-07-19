/**
 * IDS Motion Design System
 * Central source of truth for all Framer Motion animation variants and spring configs.
 * Import from here to guarantee consistency across the dashboard.
 */

// ─── Spring presets ──────────────────────────────────────────────────────────

export const springs = {
  /** Snappy UI response — buttons, toggles, small elements */
  snappy: { type: "spring", stiffness: 400, damping: 30 },

  /** Smooth card entrance / hover — the default */
  smooth: { type: "spring", stiffness: 300, damping: 28 },

  /** Gentle reveal — overlays, modals, sheets */
  gentle: { type: "spring", stiffness: 220, damping: 26 },

  /** Soft, content-heavy panels */
  soft:   { type: "spring", stiffness: 180, damping: 24 },
};

// ─── Fade + slide up — staggered card entrance ───────────────────────────────

export const cardEntrance = {
  hidden: { opacity: 0, y: 14, scale: 0.98 },
  show:   { opacity: 1, y: 0,  scale: 1,   transition: springs.smooth },
};

/** Container that staggers its children 90ms apart */
export const staggerContainer = (stagger = 0.09, delayChildren = 0.05) => ({
  hidden: {},
  show:   { transition: { staggerChildren: stagger, delayChildren } },
});

// ─── List item — activity feed rows ──────────────────────────────────────────

export const listItem = {
  hidden: { opacity: 0, x: -10 },
  show:   { opacity: 1, x: 0, transition: springs.smooth },
  exit:   { opacity: 0, x: 10, transition: { duration: 0.18 } },
};

// ─── Toast enter / exit ───────────────────────────────────────────────────────

export const toastVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.94 },
  show:   { opacity: 1, y: 0,  scale: 1,   transition: springs.snappy },
  exit:   { opacity: 0, y: 12, scale: 0.95, transition: { duration: 0.2, ease: "easeIn" } },
};

// ─── Modal / overlay ─────────────────────────────────────────────────────────

export const modalBackdrop = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 0.22, ease: "easeOut" } },
  exit:   { opacity: 0, transition: { duration: 0.18, ease: "easeIn"  } },
};

export const modalPanel = {
  hidden: { opacity: 0, scale: 0.96, y: 10 },
  show:   { opacity: 1, scale: 1,    y: 0,  transition: springs.gentle },
  exit:   { opacity: 0, scale: 0.97, y: 6,  transition: { duration: 0.18, ease: "easeIn" } },
};

// ─── Bottom sheet ─────────────────────────────────────────────────────────────

export const sheetVariants = {
  hidden: { y: "100%" },
  show:   { y: 0, transition: springs.gentle },
  exit:   { y: "100%", transition: { duration: 0.22, ease: "easeIn" } },
};

// ─── Sidebar drawer ───────────────────────────────────────────────────────────

export const sidebarVariants = {
  hidden: { x: "-100%" },
  show:   { x: 0, transition: springs.gentle },
  exit:   { x: "-100%", transition: { duration: 0.22, ease: "easeIn" } },
};

// ─── Hover / tap interactions ─────────────────────────────────────────────────

/** Card lift — used on KPI cards, camera feeds */
export const cardHover = {
  scale:     1.02,
  y:         -3,
  transition: springs.snappy,
};
export const cardTap = { scale: 0.985, transition: springs.snappy };

/** Row lift — used on event rows, table rows */
export const rowHover = {
  x:          3,
  backgroundColor: "rgba(24,28,35,1)",   // soc-elevated
  transition: springs.snappy,
};

// ─── Notification badge pop ───────────────────────────────────────────────────

export const badgePop = {
  initial:  { scale: 0.5, opacity: 0 },
  animate:  { scale: 1,   opacity: 1, transition: springs.snappy },
  exit:     { scale: 0.3, opacity: 0, transition: { duration: 0.12 } },
};

// ─── Page route transition ────────────────────────────────────────────────────

export const pageTransition = {
  hidden: { opacity: 0, y: 8 },
  show:   { opacity: 1, y: 0, transition: { ...springs.smooth, delay: 0.04 } },
  exit:   { opacity: 0, y: -6, transition: { duration: 0.15 } },
};
