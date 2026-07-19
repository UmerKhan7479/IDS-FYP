import React, { useState, useRef, useEffect } from "react";
import {
  Bell,
  LogOut,
  Flame,
  ShieldAlert,
  Eye,
  Info,
  Footprints,
  Trash2,
  CheckCheck,
  Menu,
  Radio,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../context/NotificationContext";
import { useNavigate } from "react-router-dom";
import { cn } from "../../lib/utils";

const SEVERITY_ICONS = {
  Critical: Flame,
  High:     Footprints,
  Medium:   Eye,
  Low:      Eye,
  Info:     Info,
};

const SEVERITY_COLORS = {
  Critical: "text-critical",
  High:     "text-warning",
  Medium:   "text-warning",
  Low:      "text-accent",
  Info:     "text-soc-muted",
};

const SEVERITY_BG = {
  Critical: "bg-critical/10",
  High:     "bg-warning/10",
  Medium:   "bg-warning/10",
  Low:      "bg-accent/10",
  Info:     "bg-soc-elevated",
};

export function Header({ title, subtitle, onMenuClick }) {
  const { user, logout } = useAuth();
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    clearAll,
    openEvidenceModal,
  } = useNotifications();

  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="h-14 sticky top-0 z-20 flex items-center justify-between px-4 lg:px-6 bg-soc-surface/90 backdrop-blur-md border-b border-soc-border shrink-0">
      {/* ── Left: hamburger + page title ─────────────────────────── */}
      <div className="flex items-center gap-3 min-w-0">
        {/* Hamburger — mobile only */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-1.5 rounded-soc hover:bg-soc-elevated text-soc-muted hover:text-soc-text transition-colors"
          aria-label="Open navigation"
        >
          <Menu size={18} />
        </button>

        <div className="min-w-0">
          <h1 className="text-sm font-semibold text-soc-text truncate leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[10px] text-soc-muted truncate leading-tight mt-0.5 hidden sm:block">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* ── Right: live indicator + bell + user ──────────────────── */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Live streaming indicator */}
        <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-soc bg-soc-elevated border border-soc-border">
          <Radio size={10} className="text-critical animate-pulse" />
          <span className="text-[10px] font-mono text-soc-muted tracking-wider">LIVE</span>
        </div>

        <div className="w-px h-5 bg-soc-border" />

        {/* ── Bell / Notifications ─────────────────────────────── */}
        <div className="relative" ref={dropdownRef}>
          <button
            id="notifications-btn"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className={cn(
              "relative p-2 rounded-soc transition-colors",
              dropdownOpen ? "bg-soc-elevated" : "hover:bg-soc-elevated"
            )}
            title="Notifications"
          >
            <Bell size={16} className="text-soc-muted" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-critical text-[9px] font-bold text-white flex items-center justify-center border border-soc-surface">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification dropdown */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-soc-surface border border-soc-border rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.7)] z-50 overflow-hidden flex flex-col max-h-[480px]">
              {/* Dropdown header */}
              <div className="px-4 py-3 bg-soc-elevated border-b border-soc-border flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-soc-text">Notifications</span>
                  {unreadCount > 0 && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold bg-critical/10 text-red-300 rounded-full border border-critical/20">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <button
                      onClick={() => markAllAsRead()}
                      className="text-[10px] font-medium text-accent hover:text-blue-300 flex items-center gap-1 transition-colors"
                    >
                      <CheckCheck size={11} /> Mark read
                    </button>
                  )}
                  {notifications.length > 0 && (
                    <button
                      onClick={() => clearAll()}
                      className="text-[10px] font-medium text-soc-muted hover:text-critical flex items-center gap-1 transition-colors"
                    >
                      <Trash2 size={11} /> Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Notification list */}
              <div className="overflow-y-auto flex-1 divide-y divide-soc-border">
                {notifications.length > 0 ? (
                  notifications.map((item) => {
                    const Icon = SEVERITY_ICONS[item.severity] || Info;
                    const colorClass = SEVERITY_COLORS[item.severity] || "text-soc-muted";
                    const bgClass = SEVERITY_BG[item.severity] || "bg-soc-elevated";

                    return (
                      <div
                        key={item.id}
                        onClick={() => {
                          markAsRead(item.id);
                          if (item.incidentId) openEvidenceModal(item.incidentId);
                          setDropdownOpen(false);
                        }}
                        className={cn(
                          "p-3.5 flex items-start gap-3 cursor-pointer transition-colors relative",
                          "hover:bg-soc-elevated",
                          !item.read && "bg-critical/5"
                        )}
                      >
                        <div className={cn("p-1.5 rounded-soc shrink-0", bgClass, colorClass)}>
                          <Icon size={13} />
                        </div>
                        <div className="flex-1 min-w-0 pr-3">
                          <p
                            className={cn(
                              "text-xs leading-normal",
                              !item.read ? "font-semibold text-soc-text" : "text-soc-muted"
                            )}
                          >
                            {item.text}
                          </p>
                          <span className="text-[10px] text-soc-muted block mt-1 font-mono">
                            {item.time}
                          </span>
                        </div>
                        {!item.read && (
                          <span className="w-1.5 h-1.5 rounded-full bg-critical absolute right-3.5 top-[18px]" />
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="p-8 text-center flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-soc-elevated border border-soc-border flex items-center justify-center">
                      <Bell size={18} className="text-soc-muted opacity-50" />
                    </div>
                    <p className="text-xs text-soc-muted">No notifications yet</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="w-px h-5 bg-soc-border" />

        {/* ── User info + logout ───────────────────────────────── */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-critical/10 border border-critical/30 flex items-center justify-center text-xs font-bold text-critical">
            {(user?.email || "A").charAt(0).toUpperCase()}
          </div>
          <div className="hidden md:block leading-tight">
            <div className="text-[11px] font-medium text-soc-text truncate max-w-[120px]">
              {user?.email || "admin@IDS.io"}
            </div>
            <div className="text-[10px] text-soc-muted">{user?.role || "Administrator"}</div>
          </div>
          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="p-1.5 rounded-soc hover:bg-soc-elevated text-soc-muted hover:text-critical transition-colors"
            title="Log out"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </header>
  );
}
