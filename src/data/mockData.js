// Mock data layer. Shapes mirror the documents a Node/MongoDB API
// would return, so swapping fetch() calls in later is a drop-in change.

export const CAMERAS = [
  {
    id: "CAM-01",
    name: "Warehouse Bay — North",
    location: "Warehouse A / Bay 3",
    status: "critical",
    alertType: "Fire",
    confidence: 96,
    videoKey: "fire_detection",
    eventMarkers: [
      { timeStart: 2.0, timeEnd: 14.0, label: "Fire", confidence: 96, box: { bottom: "18%", left: "38%", width: "24%", height: "20%" } }
    ]
  },
  {
    id: "CAM-02",
    name: "Perimeter Fence — East",
    location: "Perimeter / Gate 2",
    status: "warning",
    alertType: "Loitering",
    confidence: 78,
    videoKey: "loitering_detection_final",
    eventMarkers: [
      { timeStart: 3.0, timeEnd: 12.0, label: "Loitering", confidence: 78, box: { bottom: "22%", left: "50%", width: "16%", height: "42%" } },
      { timeStart: 15.0, timeEnd: 24.0, label: "Suspicious Behavior", confidence: 80, box: { bottom: "18%", left: "42%", width: "14%", height: "38%" } }
    ]
  },
  {
    id: "CAM-05",
    name: "Loading Dock — Rear",
    location: "Warehouse B / Dock 1",
    status: "warning",
    alertType: "Intrusion",
    confidence: 82,
    videoKey: "intrusion_detection_final",
    eventMarkers: [
      { timeStart: 4.0, timeEnd: 15.0, label: "Intrusion", confidence: 82, box: { bottom: "20%", left: "35%", width: "18%", height: "45%" } }
    ]
  },
];

export const INCIDENTS = [
  {
    id: 1,
    date: "2026-07-10",
    time: "02:14:09",
    camera: "Warehouse A / Bay 3",
    type: "Fire",
    severity: "Critical",
    confidence: 96,
    videoKey: "fire_detection",
    eventMarkers: [
      { timeStart: 2.0, timeEnd: 14.0, label: "Fire Detected", confidence: 96, box: { bottom: "18%", left: "38%", width: "24%", height: "20%" } }
    ]
  },
  {
    id: 2,
    date: "2026-07-10",
    time: "01:02:41",
    camera: "Perimeter / Gate 2",
    type: "Loitering",
    severity: "Medium",
    confidence: 78,
    videoKey: "loitering_detection_final",
    eventMarkers: [
      { timeStart: 3.0, timeEnd: 12.0, label: "Loitering Alert", confidence: 78, box: { bottom: "22%", left: "50%", width: "16%", height: "42%" } }
    ]
  },
  {
    id: 3,
    date: "2026-07-09",
    time: "23:47:12",
    camera: "Warehouse B / Dock 1",
    type: "Intrusion",
    severity: "High",
    confidence: 82,
    videoKey: "intrusion_detection_final",
    eventMarkers: [
      { timeStart: 4.0, timeEnd: 15.0, label: "Zone Intrusion", confidence: 82, box: { bottom: "20%", left: "35%", width: "18%", height: "45%" } }
    ]
  },
  {
    id: 4,
    date: "2026-07-09",
    time: "20:33:55",
    camera: "Perimeter / Gate 2",
    type: "Violence",
    severity: "Critical",
    confidence: 91,
    videoKey: "intrusion_detection_final",
    eventMarkers: [
      { timeStart: 2.0, timeEnd: 10.0, label: "Physical Conflict", confidence: 91, box: { bottom: "20%", left: "40%", width: "20%", height: "40%" } }
    ]
  },
  {
    id: 5,
    date: "2026-07-09",
    time: "18:05:20",
    camera: "Warehouse B / Dock 1",
    type: "Intrusion",
    severity: "Medium",
    confidence: 74,
    videoKey: "intrusion_detection_final",
    eventMarkers: [
      { timeStart: 4.0, timeEnd: 12.0, label: "Unauthorized Person", confidence: 74, box: { bottom: "15%", left: "30%", width: "15%", height: "40%" } }
    ]
  },
  {
    id: 6,
    date: "2026-07-08",
    time: "22:58:03",
    camera: "Perimeter / Gate 2",
    type: "Loitering",
    severity: "Low",
    confidence: 61,
    videoKey: "loitering_detection_final",
    eventMarkers: [
      { timeStart: 6.0, timeEnd: 15.0, label: "Loitering Behavior", confidence: 61, box: { bottom: "20%", left: "45%", width: "14%", height: "35%" } }
    ]
  },
  {
    id: 7,
    date: "2026-07-08",
    time: "14:12:47",
    camera: "Warehouse B / Dock 1",
    type: "Violence",
    severity: "High",
    confidence: 88,
    videoKey: "intrusion_detection_final",
    eventMarkers: [
      { timeStart: 3.0, timeEnd: 11.0, label: "Violence Incident", confidence: 88, box: { bottom: "10%", left: "20%", width: "18%", height: "45%" } }
    ]
  },
  {
    id: 8,
    date: "2026-07-07",
    time: "03:41:30",
    camera: "Warehouse A / Bay 3",
    type: "Fire",
    severity: "Critical",
    confidence: 97,
    videoKey: "fire_detection",
    eventMarkers: [
      { timeStart: 1.0, timeEnd: 8.0, label: "Smoke Detected", confidence: 97, box: { bottom: "30%", left: "40%", width: "20%", height: "20%" } }
    ]
  },
  {
    id: 9,
    date: "2026-07-06",
    time: "11:20:16",
    camera: "Warehouse B / Dock 1",
    type: "Intrusion",
    severity: "Low",
    confidence: 58,
    videoKey: "intrusion_detection_final",
    eventMarkers: [
      { timeStart: 5.0, timeEnd: 12.0, label: "Intruder Alert", confidence: 58, box: { bottom: "25%", left: "60%", width: "12%", height: "25%" } }
    ]
  },
  {
    id: 10,
    date: "2026-07-05",
    time: "09:14:02",
    camera: "Perimeter / Gate 2",
    type: "Loitering",
    severity: "Medium",
    confidence: 69,
    videoKey: "loitering_detection_final",
    eventMarkers: [
      { timeStart: 2.0, timeEnd: 10.0, label: "Loitering Flagged", confidence: 69, box: { bottom: "20%", left: "35%", width: "15%", height: "35%" } }
    ]
  },
  {
    id: 11,
    date: "2026-07-04",
    time: "19:45:33",
    camera: "Warehouse A / Bay 3",
    type: "Intrusion",
    severity: "High",
    confidence: 85,
    videoKey: "intrusion_detection_final",
    eventMarkers: [
      { timeStart: 1.0, timeEnd: 9.0, label: "Intruder Alert", confidence: 85, box: { bottom: "15%", left: "45%", width: "16%", height: "40%" } }
    ]
  },
  {
    id: 12,
    date: "2026-07-03",
    time: "07:02:11",
    camera: "Warehouse A / Bay 3",
    type: "Fire",
    severity: "Low",
    confidence: 55,
    videoKey: "fire_detection",
    eventMarkers: [
      { timeStart: 4.0, timeEnd: 10.0, label: "Heat anomaly", confidence: 55, box: { bottom: "25%", left: "30%", width: "10%", height: "15%" } }
    ]
  },
];

export const RECENT_ACTIVITY = [
  { id: 1, incidentId: 1, time: "2 min ago", text: "Fire detected — Warehouse A / Bay 3", severity: "Critical" },
  { id: 2, incidentId: 2, time: "18 min ago", text: "Loitering flagged — Perimeter / Gate 2", severity: "Medium" },
  { id: 3, incidentId: 3, time: "41 min ago", text: "Intrusion flagged — Warehouse B / Dock 1", severity: "High" },
  { id: 4, incidentId: null, time: "1 hr ago", text: "Camera CAM-02 reconnected after signal drop", severity: "Info" },
  { id: 5, incidentId: 4, time: "3 hr ago", text: "Violence detected — Perimeter / Gate 2", severity: "Critical" },
];

export const DEFAULT_CAMERA_SOURCES = [
  { id: 1, name: "Warehouse Bay — North", url: "rtsp://10.0.4.11:554/stream1" },
  { id: 2, name: "Perimeter Fence — East", url: "rtsp://10.0.4.12:554/stream1" },
  { id: 3, name: "Loading Dock — Rear", url: "rtsp://10.0.4.15:554/stream1" },
];

export const DEFAULT_THRESHOLDS = { Fire: 85, Intrusion: 70, Violence: 80, Loitering: 60 };
