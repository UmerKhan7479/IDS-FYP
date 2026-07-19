import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ShieldAlert, ArrowRight, Video, Radio, Cpu, Bell } from "lucide-react";
import heroCamera from "../assets/hero-camera.png";
import { springs } from "../lib/motion";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-soc-text flex items-center justify-center relative overflow-hidden px-4 sm:px-6">
      {/* ── Ambient Background Glows ─────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Glow Orb Left (Blue/Indigo) */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.45, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)" }}
        />
        {/* Glow Orb Right (Purple) */}
        <motion.div
          animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-1/4 -right-1/4 w-[600px] h-[600px] rounded-full blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)" }}
        />
        {/* Fine background grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(var(--soc-border) 1px, transparent 1px), linear-gradient(90deg, var(--soc-border) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* ── SVG Organic Wave Line Animation ──────────────────────── */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        viewBox="0 0 1440 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="wave-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
          <filter id="glow-wave" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="15" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <motion.path
          d="M -100 450 C 350 200, 550 650, 950 350 C 1200 150, 1400 480, 1600 320"
          stroke="url(#wave-grad)"
          strokeWidth="3.5"
          filter="url(#glow-wave)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.35 }}
          transition={{ duration: 2.8, ease: "easeInOut" }}
        />
      </svg>

      {/* ── Landing Navigation Header ────────────────────────────── */}
      <header className="absolute top-0 inset-x-0 h-20 px-6 sm:px-12 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-soc bg-critical/10 border border-critical/30 flex items-center justify-center">
            <ShieldAlert size={16} className="text-critical" />
          </div>
          <div>
            <span className="font-bold text-sm tracking-tight text-soc-text">IDS</span>
            <span className="block text-[8px] font-mono text-soc-muted tracking-widest uppercase">
              CCTV AI Console
            </span>
          </div>
        </div>

        {/* Live System Indicator */}
        <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-success/5 border border-success/20">
          <motion.span
            className="w-1.5 h-1.5 rounded-full bg-success"
            animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="text-[10px] font-mono font-semibold tracking-wider text-green-400 uppercase">
            Inference Online
          </span>
        </div>
      </header>

      {/* ── Main Hero Layout ─────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen lg:h-screen items-center gap-12 lg:gap-16 max-w-7xl w-full mx-auto px-6 pt-24 pb-12 relative z-10">
        
        {/* Left Side: Cinematic Copy & CTA */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
          className="flex flex-col text-center lg:text-left order-2 lg:order-1 select-none"
        >
          {/* Micro pill badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-semibold tracking-widest uppercase mb-6 self-center lg:self-start">
            <Cpu size={11} />
            Next-Gen Threat Analytics
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.08] mb-2 uppercase">
            Intelligent Video <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
              Surveillance
            </span>
          </h1>

          <h2 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold tracking-widest text-outline uppercase mb-6">
            Real-time Threat Detection
          </h2>

          <p className="text-xs sm:text-sm text-soc-muted leading-relaxed max-w-lg mb-8 mx-auto lg:mx-0">
            Harnessing state-of-the-art computer vision models to identify fires, loitering anomalies, and zone intrusions across your network. Instantly logs incidents, triggers alerts, and archives evidence clips without latency.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <motion.button
              onClick={() => navigate("/overview")}
              whileHover={{ 
                scale: 1.04, 
                boxShadow: "0 0 35px rgba(231, 76, 60, 0.5)", 
                transition: springs.snappy 
              }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-8 py-3.5 bg-critical hover:bg-red-500 text-white rounded-soc text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 group transition-colors shadow-lg cursor-pointer"
            >
              Enter Dashboard
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.button
              onClick={() => navigate("/live")}
              whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.06)", transition: springs.snappy }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-7 py-3.5 bg-transparent border border-soc-border hover:border-soc-muted text-soc-text rounded-soc text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Video size={13} />
              View Live Feeds
            </motion.button>
          </div>

          {/* Micro stats banner */}
          <div className="grid grid-cols-3 gap-4 border-t border-soc-border/40 pt-8 mt-12 max-w-sm sm:max-w-md mx-auto lg:mx-0">
            {[
              { icon: Cpu, label: "Latency", val: "< 45ms" },
              { icon: Bell, label: "Accuracy", val: "99.4%" },
              { icon: Radio, label: "Streams", val: "Active" },
            ].map(({ icon: StatIcon, label, val }, i) => (
              <div key={i} className="flex flex-col items-center lg:items-start">
                <span className="text-[10px] font-bold text-soc-muted flex items-center gap-1 mb-1">
                  <StatIcon size={10} className="text-indigo-400" />
                  {label}
                </span>
                <span className="text-xs font-mono font-bold text-soc-text">{val}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Floating High-Impact Camera Graphic */}
        <motion.div
          initial={{ opacity: 0, x: 35, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 90, damping: 18, delay: 0.3 }}
          className="flex items-center justify-center order-1 lg:order-2 z-10 w-full"
        >
          <div className="relative animate-float w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[480px]">
            {/* Ambient camera backlight */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 via-purple-500/10 to-transparent blur-[48px] rounded-full scale-75 pointer-events-none" />
            
            {/* The Cinematic Camera Image */}
            <img
              src={heroCamera}
              alt="CCTV AI Analytics Camera"
              className="w-full h-auto object-contain drop-shadow-[0_15px_50px_rgba(0,0,0,0.85)] filter contrast-[1.05]"
            />

            {/* AI HUD overlay decorations */}
            <div className="absolute top-1/4 left-1/4 border-t border-l border-indigo-400/40 w-8 h-8 pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 border-b border-r border-indigo-400/40 w-8 h-8 pointer-events-none" />
          </div>
        </motion.div>

      </div>
    </div>
  );
}
