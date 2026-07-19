import React, { useState } from "react";
import { motion } from "framer-motion";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { ShieldAlert, Mail, Lock, Loader2, Radio } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { useAuth } from "../context/AuthContext";
import { staggerContainer, cardEntrance, springs } from "../lib/motion";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email,    setEmail]    = useState("admin@IDS.io");
  const [password, setPassword] = useState("");
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  if (user) return <Navigate to={location.state?.from?.pathname || "/overview"} replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Enter your email and password to continue.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      login(email);
      setLoading(false);
      navigate(location.state?.from?.pathname || "/overview", { replace: true });
    }, 700);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-soc-bg px-4 relative overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(var(--soc-border) 1px, transparent 1px), linear-gradient(90deg, var(--soc-border) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Glow orb */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(231,76,60,0.08) 0%, transparent 70%)" }}
      />

      <motion.div
        className="w-full max-w-sm relative z-10"
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        animate="show"
      >
        {/* Brand header */}
        <motion.div variants={cardEntrance} className="flex flex-col items-center mb-8">
          <motion.div
            className="relative mb-4"
            whileHover={{ scale: 1.05, transition: springs.snappy }}
          >
            <div className="w-14 h-14 rounded-xl bg-critical/10 border border-critical/30 flex items-center justify-center">
              <ShieldAlert size={24} className="text-critical" strokeWidth={1.8} />
            </div>
            <motion.div
              className="absolute inset-0 rounded-xl border border-critical/20"
              animate={{ scale: [1.1, 1.2, 1.1], opacity: [0.4, 0.1, 0.4] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-0 rounded-xl border border-critical/10"
              animate={{ scale: [1.2, 1.35, 1.2], opacity: [0.2, 0.05, 0.2] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.3 }}
            />
          </motion.div>

          <h1 className="text-xl font-bold text-soc-text tracking-tight">IDS Console</h1>
          <p className="text-xs text-soc-muted mt-1.5 text-center max-w-[220px] leading-relaxed">
            Administrator access to the CCTV incident detection platform
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          variants={cardEntrance}
          className="bg-soc-surface border border-soc-border rounded-xl shadow-[0_8px_40px_rgba(0,0,0,0.6)] p-6"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <motion.div
              className="flex flex-col gap-1.5"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 28 }}
            >
              <label className="text-[11px] font-semibold text-soc-muted uppercase tracking-widest">Work email</label>
              <div className="relative">
                <Mail size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-soc-muted" />
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="pl-9" autoComplete="username" id="login-email" />
              </div>
            </motion.div>

            <motion.div
              className="flex flex-col gap-1.5"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, type: "spring", stiffness: 300, damping: 28 }}
            >
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-semibold text-soc-muted uppercase tracking-widest">Password</label>
                <button type="button" className="text-[11px] text-accent hover:text-blue-300 transition-colors">Forgot password?</button>
              </div>
              <div className="relative">
                <Lock size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-soc-muted" />
                <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••••" className="pl-9" autoComplete="current-password" id="login-password" />
              </div>
            </motion.div>

            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="px-3 py-2 rounded-soc bg-critical/10 border border-critical/25"
              >
                <p className="text-xs text-red-300">{error}</p>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, type: "spring", stiffness: 300, damping: 28 }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button type="submit" variant="critical" size="md" className="w-full mt-1" id="login-submit" disabled={loading}>
                {loading ? <Loader2 size={14} className="animate-spin" /> : null}
                {loading ? "Verifying…" : "Sign in"}
              </Button>
            </motion.div>
          </form>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-2 mt-5"
        >
          <Radio size={10} className="text-success" />
          <p className="text-[10px] text-soc-muted font-mono">
            Protected system · SOC 2 environment · access is logged
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
