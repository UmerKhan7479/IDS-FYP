import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Flame, Eye, Footprints, Video, Radio, Maximize2 } from "lucide-react";
import { cn } from "../../lib/utils";
import videoAssets from "../../data/videoAssets";
import { useNotifications } from "../../context/NotificationContext";
import { cardEntrance, springs } from "../../lib/motion";

const ALERT_ICON = {
  Fire:      Flame,
  Loitering: Eye,
  Intrusion: Footprints,
  Violence:  Footprints,
};

export function CameraFeed({ camera, index = 0 }) {
  const { addNotification } = useNotifications();
  const videoRef = useRef(null);
  const videoUrl = videoAssets[camera.videoKey];

  const [activeMarker, setActiveMarker] = useState(null);
  const [cctvTime,     setCctvTime]     = useState("");

  const isCritical = camera.status === "critical";
  const isWarning  = camera.status === "warning";
  const Icon = ALERT_ICON[camera.alertType] || Eye;

  const lastTimeRef        = useRef(0);
  const notifiedMarkersRef = useRef(new Set());

  // CCTV clock
  useEffect(() => {
    const timer = setInterval(() => {
      const now  = new Date();
      const yyyy = now.getFullYear();
      const mm   = String(now.getMonth() + 1).padStart(2, "0");
      const dd   = String(now.getDate()).padStart(2, "0");
      const hh   = String(now.getHours()).padStart(2, "0");
      const min  = String(now.getMinutes()).padStart(2, "0");
      const ss   = String(now.getSeconds()).padStart(2, "0");
      setCctvTime(`${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Programmatic autoplay trigger to bypass flakiness with SPA route mounting
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.warn(`[CameraFeed] Autoplay blocked/failed for ${camera.id}:`, err);
      });
    }
  }, [videoUrl]);

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const time = videoRef.current.currentTime;

    if (time < lastTimeRef.current && time < 0.5) {
      notifiedMarkersRef.current.clear();
    }
    lastTimeRef.current = time;

    const marker = camera.eventMarkers?.find(
      (m) => time >= m.timeStart && time <= m.timeEnd
    );

    if (marker) {
      setActiveMarker(marker);
      const markerKey = `${camera.id}-${marker.label}-${marker.timeStart}`;
      if ((isCritical || isWarning) && !notifiedMarkersRef.current.has(markerKey)) {
        notifiedMarkersRef.current.add(markerKey);
        const incidentIdMap = { "CAM-01": 1, "CAM-02": 2, "CAM-05": 3 };
        addNotification({
          text: `${marker.label} detected on ${camera.name} (${camera.id})`,
          severity: camera.alertType || (isCritical ? "Critical" : "Medium"),
          incidentId: incidentIdMap[camera.id] || null,
        });
      }
    } else {
      setActiveMarker(null);
    }
  };

  return (
    <motion.div
      variants={cardEntrance}
      initial="hidden"
      animate="show"
      transition={{ delay: 0.08 + index * 0.1, type: "spring", stiffness: 280, damping: 26 }}
      whileHover={{
        scale: 1.015,
        y: -3,
        transition: springs.snappy,
      }}
      className={cn(
        "rounded-soc overflow-hidden border bg-soc-surface shadow-soc-card",
        "transition-shadow duration-300 will-change-transform",
        isCritical
          ? "border-critical/50 ring-pulse-critical"
          : isWarning
          ? "border-warning/30 ring-glow-warning"
          : "border-soc-border"
      )}
    >
      {/* ── Video area ─────────────────────────────────────────── */}
      <div className="relative aspect-video w-full overflow-hidden bg-soc-bg">
        {videoUrl ? (
          <video
            ref={videoRef}
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            onTimeUpdate={handleTimeUpdate}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Video size={26} className="text-soc-muted opacity-30" strokeWidth={1.3} />
          </div>
        )}

        {/* Gradients */}
        <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-black/60 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent scanline pointer-events-none" />

        {/* CCTV timestamp */}
        <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded border border-white/10 font-mono text-[9px] text-slate-300 pointer-events-none">
          {cctvTime}
        </div>

        {/* AI detection overlay */}
        {activeMarker ? (
          <>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={springs.snappy}
              className={cn(
                "absolute top-2.5 right-2.5 flex items-center gap-1.5 px-2 py-0.5 rounded border backdrop-blur-sm",
                isCritical ? "bg-black/70 border-critical/60" : "bg-black/70 border-warning/50"
              )}
            >
              <Icon size={11} className={isCritical ? "text-red-400" : "text-yellow-400"} />
              <span className={cn("text-[9px] font-bold tracking-wider", isCritical ? "text-red-300" : "text-yellow-300")}>
                {activeMarker.label.toUpperCase()}
              </span>
              <span className="text-[9px] font-mono text-white/70 border-l border-white/20 pl-1.5">
                {activeMarker.confidence}%
              </span>
            </motion.div>

            {/* Bounding box */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15 }}
              className={cn(
                "absolute border-2 rounded-sm select-none pointer-events-none",
                isCritical ? "border-critical shadow-soc-glow-critical" : "border-warning shadow-soc-glow-warning"
              )}
              style={{
                bottom: activeMarker.box.bottom,
                left:   activeMarker.box.left,
                width:  activeMarker.box.width,
                height: activeMarker.box.height,
                transition: "all 0.1s linear",
              }}
            />
          </>
        ) : (
          (isCritical || isWarning) && (
            <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-black/60 border border-white/10 backdrop-blur-sm flex items-center gap-1.5">
              <motion.span
                className="w-1 h-1 rounded-full bg-warning"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
              <span className="text-[9px] font-mono text-slate-300">SCANNING…</span>
            </div>
          )
        )}

        {/* LIVE badge */}
        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded border border-white/10">
          <motion.span
            className="w-1.5 h-1.5 rounded-full bg-critical"
            animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="text-[9px] font-mono text-white/90 tracking-widest">LIVE</span>
        </div>
        <Radio size={10} className="absolute bottom-2.5 right-2.5 text-white/40" />
      </div>

      {/* ── Camera info strip ──────────────────────────────────── */}
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-soc-elevated border-t border-soc-border">
        <div className="min-w-0">
          <p className="text-fluid-xs font-semibold text-soc-text truncate">{camera.name}</p>
          <p className="text-[10px] text-soc-muted font-mono truncate mt-0.5">
            {camera.id} · {camera.location}
          </p>
        </div>
        <motion.span
          layout
          className={cn(
            "text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0 ml-2",
            isCritical
              ? "bg-critical/10 text-red-300 border-critical/30"
              : isWarning
              ? "bg-warning/10 text-yellow-300 border-warning/30"
              : "bg-success/10 text-green-300 border-success/30"
          )}
        >
          {isCritical ? "Critical" : isWarning ? "Warning" : "Normal"}
        </motion.span>
      </div>
    </motion.div>
  );
}
