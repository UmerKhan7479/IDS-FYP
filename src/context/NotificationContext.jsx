import React, { createContext, useContext, useState, useCallback } from "react";
import { INCIDENTS } from "../data/mockData";

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([
    { id: "notif-1", text: "Fire detected — Warehouse A / Bay 3", severity: "Critical", time: "2 min ago", read: false, incidentId: 1 },
    { id: "notif-2", text: "Loitering flagged — Perimeter / Gate 2", severity: "Medium", time: "18 min ago", read: false, incidentId: 2 },
    { id: "notif-3", text: "Intrusion flagged — Warehouse B / Dock 1", severity: "High", time: "41 min ago", read: true, incidentId: 3 },
    { id: "notif-4", text: "Camera CAM-06 reconnected after signal drop", severity: "Info", time: "1 hr ago", read: true, incidentId: null },
    { id: "notif-5", text: "Violence detected — Parking / Level 1", severity: "Critical", time: "3 hr ago", read: true, incidentId: 4 },
  ]);

  const [toasts, setToasts] = useState([]);
  const [activeModalIncident, setActiveModalIncident] = useState(null);

  const addNotification = useCallback(({ text, severity, incidentId }) => {
    const id = `notif-${Date.now()}`;
    const newNotif = {
      id,
      text,
      severity,
      time: "Just now",
      read: false,
      incidentId
    };

    // Add to notifications list
    setNotifications((prev) => [newNotif, ...prev]);

    // Add to toast stack
    const toastId = `toast-${Date.now()}`;
    setToasts((prev) => [...prev, { id: toastId, title: "Incident Detected", text, severity, incidentId }]);

    // Auto dismiss toast after 6 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== toastId));
    }, 6000);
  }, []);

  const dismissToast = useCallback((toastId) => {
    setToasts((prev) => prev.filter((t) => t.id !== toastId));
  }, []);

  const markAsRead = useCallback((id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  const openEvidenceModal = useCallback((incidentOrId) => {
    if (typeof incidentOrId === "number" || typeof incidentOrId === "string") {
      const incident = INCIDENTS.find((i) => i.id === Number(incidentOrId));
      if (incident) {
        setActiveModalIncident(incident);
      }
    } else {
      setActiveModalIncident(incidentOrId);
    }
  }, []);

  const closeEvidenceModal = useCallback(() => {
    setActiveModalIncident(null);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        toasts,
        activeModalIncident,
        addNotification,
        dismissToast,
        markAsRead,
        markAllAsRead,
        clearAll,
        openEvidenceModal,
        closeEvidenceModal,
        unreadCount
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotifications must be used within a NotificationProvider");
  }
  return context;
}
