import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play, Pause, RotateCcw, Volume2, VolumeX,
  Download, X, Calendar, Clock, Video,
  Percent, Eye, ChevronRight,
} from "lucide-react";
import { useNotifications } from "../../context/NotificationContext";
import videoAssets from "../../data/videoAssets";
import { Badge } from "../ui/badge";
import { cn } from "../../lib/utils";
import { modalBackdrop, modalPanel, springs } from "../../lib/motion";

const SEVERITY_TONES = {
  Critical: "critical",
  High:     "high",
  Medium:   "medium",
  Low:      "low",
};

function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

export function VideoEvidenceModal() {
  const { activeModalIncident: incident, closeEvidenceModal } = useNotifications();
  const videoRef = useRef(null);

  const [isPlaying,     setIsPlaying]     = useState(false);
  const [currentTime,   setCurrentTime]   = useState(0);
  const [duration,      setDuration]      = useState(0);
  const [isMuted,       setIsMuted]       = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [activeMarker,  setActiveMarker]  = useState(null);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setActiveMarker(null);
  }, [incident]);

  useEffect(() => {
    if (!incident) return;
    const handler = (e) => { if (e.key === "Escape") closeEvidenceModal(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [incident, closeEvidenceModal]);

  const videoUrl = incident ? videoAssets[incident.videoKey] : null;

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (isPlaying) videoRef.current.pause();
    else videoRef.current.play().catch(() => {});
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const time = videoRef.current.currentTime;
    setCurrentTime(time);
    const marker = incident?.eventMarkers?.find(
      (m) => time >= m.timeStart && time <= m.timeEnd
    );
    setActiveMarker(marker || null);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
  };

  const handleScrub = (e) => {
    if (!videoRef.current) return;
    const time = parseFloat(e.target.value);
    videoRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const handleSpeedChange = (speed) => {
    if (!videoRef.current) return;
    videoRef.current.playbackRate = speed;
    setPlaybackSpeed(speed);
  };

  const handleSkip = (seconds) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Math.min(
      Math.max(0, videoRef.current.currentTime + seconds),
      duration
    );
  };

  const handleSeekTo = (timeStart) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = timeStart;
    setCurrentTime(timeStart);
    videoRef.current.play().catch(() => {});
    setIsPlaying(true);
  };

  return (
    <AnimatePresence>
      {incident && (
        <motion.div
          key="modal-backdrop"
          variants={modalBackdrop}
          initial="hidden"
          animate="show"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/90 backdrop-blur-md"
          onClick={(e) => { if (e.target === e.currentTarget) closeEvidenceModal(); }}
        >
          <motion.div
            key="modal-panel"
            variants={modalPanel}
            initial="hidden"
            animate="show"
            exit="exit"
            className="relative bg-soc-surface border border-soc-border text-soc-text rounded-xl shadow-[0_24px_80px_rgba(0,0,0,0.8)] overflow-hidden max-w-5xl w-full flex flex-col md:flex-row max-h-[92vh] md:max-h-[640px]"
          >
            {/* ── Close button ─────────────────────────────────────── */}
            <motion.button
              onClick={closeEvidenceModal}
              whileHover={{ scale: 1.1, rotate: 90, transition: springs.snappy }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-3 right-3 z-20 p-2 bg-soc-elevated/90 hover:bg-soc-border border border-soc-border text-soc-muted hover:text-soc-text rounded-soc transition-colors"
              title="Close (Esc)"
            >
              <X size={16} />
            </motion.button>

            {/* ══════════════════════════════════════════════════════
                LEFT — VIDEO PLAYER
            ══════════════════════════════════════════════════════ */}
            <div className="flex-1 bg-soc-bg relative flex flex-col overflow-hidden">
              <div className="relative flex-1 flex items-center justify-center bg-black min-h-0">
                {videoUrl ? (
                  <video
                    ref={videoRef}
                    src={videoUrl}
                    loop
                    muted={isMuted}
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={handleLoadedMetadata}
                    className="max-h-full max-w-full object-contain"
                    playsInline
                    onClick={handlePlayPause}
                    style={{ cursor: "pointer" }}
                  />
                ) : (
                  <div className="text-soc-muted text-sm font-mono flex flex-col items-center gap-2">
                    <Video size={32} className="opacity-30 animate-pulse" />
                    <span className="text-soc-muted text-xs">NO FOOTAGE AVAILABLE</span>
                  </div>
                )}

                {/* Detection bounding box */}
                <AnimatePresence>
                  {activeMarker && (
                    <motion.div
                      key={`${activeMarker.label}-${activeMarker.timeStart}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={springs.snappy}
                      className="absolute border-2 border-critical bg-critical/5 rounded shadow-soc-glow-critical select-none pointer-events-none"
                      style={{
                        bottom: activeMarker.box.bottom,
                        left:   activeMarker.box.left,
                        width:  activeMarker.box.width,
                        height: activeMarker.box.height,
                      }}
                    >
                      <div className="absolute top-0 left-0 bg-critical text-white font-mono text-[8px] px-1 py-0.5 rounded-br flex items-center gap-1">
                        <span>{activeMarker.label.toUpperCase()}</span>
                        <span>{activeMarker.confidence}%</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Camera watermark */}
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded text-[9px] font-mono text-slate-300 border border-white/10 uppercase tracking-widest flex items-center gap-1.5 pointer-events-none">
                  <motion.span
                    className="w-1.5 h-1.5 rounded-full bg-critical"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                  />
                  REC // {incident.camera}
                </div>
              </div>

              {/* ── Video controls ─────────────────────────────── */}
              <div className="bg-soc-elevated border-t border-soc-border p-3 flex flex-col gap-2.5 shrink-0">
                {/* Timeline with event markers */}
                <div className="relative flex items-center">
                  {incident.eventMarkers?.map((marker, i) => {
                    const startPct = duration > 0 ? (marker.timeStart / duration) * 100 : 0;
                    const endPct   = duration > 0 ? (marker.timeEnd   / duration) * 100 : 0;
                    return (
                      <div
                        key={i}
                        className="absolute h-1.5 bg-critical/50 rounded-sm pointer-events-none"
                        style={{ left: `${startPct}%`, width: `${endPct - startPct}%`, top: "50%", transform: "translateY(-50%)" }}
                      />
                    );
                  })}
                  <input
                    type="range"
                    min="0"
                    max={duration || 100}
                    step="0.01"
                    value={currentTime}
                    onChange={handleScrub}
                    className="w-full cursor-pointer"
                  />
                </div>

                {/* Buttons */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <motion.button
                      onClick={handlePlayPause}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      transition={springs.snappy}
                      className="p-2 bg-critical hover:bg-red-500 text-white rounded-soc transition-colors"
                      title={isPlaying ? "Pause" : "Play"}
                    >
                      {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                    </motion.button>

                    {[
                      { handler: () => handleSkip(-5), icon: <RotateCcw size={13} className="scale-x-[-1]" />, title: "Rewind 5s" },
                      { handler: () => handleSkip(5),  icon: <RotateCcw size={13} />,                          title: "Forward 5s" },
                      { handler: () => setIsMuted(!isMuted), icon: isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />, title: isMuted ? "Unmute" : "Mute" },
                    ].map(({ handler, icon, title }, i) => (
                      <motion.button
                        key={i}
                        onClick={handler}
                        whileHover={{ scale: 1.1, backgroundColor: "rgba(35,39,49,1)" }}
                        whileTap={{ scale: 0.88 }}
                        transition={springs.snappy}
                        className="p-1.5 bg-soc-surface hover:bg-soc-border text-soc-muted hover:text-soc-text rounded-soc transition-colors"
                        title={title}
                      >
                        {icon}
                      </motion.button>
                    ))}

                    <div className="h-3.5 w-px bg-soc-border mx-1" />
                    <span className="text-[10px] font-mono text-soc-muted">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>

                  {/* Playback speed */}
                  <div className="flex items-center gap-1">
                    {[0.5, 1, 1.5, 2].map((speed) => (
                      <motion.button
                        key={speed}
                        onClick={() => handleSpeedChange(speed)}
                        whileTap={{ scale: 0.9 }}
                        transition={springs.snappy}
                        className={cn(
                          "px-1.5 py-0.5 text-[9px] font-mono font-bold rounded transition-all",
                          playbackSpeed === speed
                            ? "bg-critical/20 text-red-300 border border-critical/40"
                            : "bg-soc-surface text-soc-muted hover:bg-soc-border"
                        )}
                      >
                        {speed}x
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ══════════════════════════════════════════════════════
                RIGHT — METADATA
            ══════════════════════════════════════════════════════ */}
            <motion.div
              className="w-full md:w-72 border-t md:border-t-0 md:border-l border-soc-border flex flex-col bg-soc-elevated overflow-y-auto"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 26, delay: 0.12 }}
            >
              <div className="flex flex-col gap-4 p-4 flex-1">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[9px] font-bold text-soc-muted uppercase tracking-widest block">
                      Evidence Locker
                    </span>
                    <h3 className="text-base font-bold text-soc-text mt-0.5">
                      {incident.type} Event
                    </h3>
                  </div>
                  <Badge tone={SEVERITY_TONES[incident.severity] || "info"}>
                    {incident.severity}
                  </Badge>
                </div>

                {/* Metadata */}
                <div className="flex flex-col gap-0 bg-soc-bg border border-soc-border rounded-soc overflow-hidden text-xs">
                  {[
                    { icon: Video,    label: "Camera",     value: incident.camera },
                    { icon: Calendar, label: "Date",       value: incident.date,             mono: true },
                    { icon: Clock,    label: "Time",       value: incident.time,             mono: true },
                    { icon: Percent,  label: "Confidence", value: `${incident.confidence}%`, mono: true, alert: true },
                  ].map(({ icon: MIcon, label, value, mono, alert }, i, arr) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 28, delay: 0.18 + i * 0.05 }}
                      className={cn(
                        "flex items-center justify-between px-3 py-2.5",
                        i < arr.length - 1 && "border-b border-soc-border"
                      )}
                    >
                      <span className="text-soc-muted flex items-center gap-1.5 text-[11px]">
                        <MIcon size={12} className="text-soc-muted" />
                        {label}
                      </span>
                      <span
                        className={cn(
                          "text-[11px] font-medium truncate max-w-[120px]",
                          alert ? "text-red-300 font-bold font-mono" : mono ? "text-soc-text font-mono" : "text-soc-text"
                        )}
                        title={value}
                      >
                        {value}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Detection markers */}
                <div>
                  <h4 className="text-[10px] font-bold text-soc-muted uppercase tracking-widest mb-2 flex items-center gap-1.5">
                    <Eye size={11} className="text-critical" />
                    Detection Markers
                  </h4>
                  <div className="flex flex-col gap-1.5">
                    {incident.eventMarkers?.map((marker, idx) => (
                      <motion.button
                        key={idx}
                        onClick={() => handleSeekTo(marker.timeStart)}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 28, delay: 0.28 + idx * 0.06 }}
                        whileHover={{ x: 3, borderColor: "rgba(231,76,60,0.4)", transition: springs.snappy }}
                        whileTap={{ scale: 0.97 }}
                        className="w-full text-left p-2.5 bg-soc-bg border border-soc-border rounded-soc flex items-center justify-between text-xs transition-colors hover:bg-soc-surface group"
                      >
                        <div>
                          <span className="text-[10px] font-bold text-red-300 block tracking-wide uppercase">
                            {marker.label}
                          </span>
                          <span className="text-soc-muted text-[10px] mt-0.5 inline-block">
                            Confidence: {marker.confidence}%
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="px-1.5 py-0.5 rounded bg-soc-elevated text-soc-muted font-mono text-[9px] border border-soc-border group-hover:text-red-300">
                            {formatTime(marker.timeStart)}–{formatTime(marker.timeEnd)}
                          </span>
                          <ChevronRight size={11} className="text-soc-muted group-hover:text-critical transition-colors" />
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Download footer */}
              <div className="p-4 border-t border-soc-border shrink-0">
                {videoUrl ? (
                  <motion.a
                    href={videoUrl}
                    download={`${incident.type}_Incident_${incident.id}.mp4`}
                    whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(231,76,60,0.3)", transition: springs.snappy }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-2.5 px-3 bg-critical hover:bg-red-500 active:bg-red-700 text-white rounded-soc text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <Download size={13} />
                    Download Evidence Clip
                  </motion.a>
                ) : (
                  <button
                    disabled
                    className="w-full py-2.5 px-3 bg-soc-bg border border-soc-border text-soc-muted rounded-soc text-xs font-semibold flex items-center justify-center gap-2 cursor-not-allowed opacity-50"
                  >
                    <Download size={13} />
                    No clip available
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
