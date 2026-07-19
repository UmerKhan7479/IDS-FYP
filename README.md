# IDS — CCTV Incident Detection Dashboard

A multi-page React application for an intelligent CCTV incident detection system.

## Stack

- React 18 + Vite
- react-router-dom (multi-page routing)
- Tailwind CSS
- lucide-react icons
- Lightweight local UI primitives styled in the shadcn/ui convention (`src/components/ui`) — the shadcn CLI wasn't run, so `Button`, `Card`, `Tabs`, `Select`, `Switch`, `Badge`, `Input`, `Slider` are hand-built equivalents you can swap for the real shadcn components later with no API changes.

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL. Log in with any email/password — auth is mocked and stored in `localStorage` for the session (see `src/context/AuthContext.jsx`).

## Pages

| Route | Page | Notes |
|---|---|---|
| `/login` | Authentication | Mock login, redirects back to the page you tried to visit |
| `/` | Overview | KPI cards + camera status + recent activity |
| `/live` | Live Surveillance | Responsive camera grid with simulated AI overlays (Fire / Intrusion / Loitering) and confidence scores |
| `/incidents` | Incident Analytics | Sortable, filterable (date / severity / type) incident table with CSV export |
| `/settings` | Configuration | Tabbed form: RTSP camera sources, AI confidence thresholds, alert routing |

## Project structure

```
src/
  components/
    ui/            reusable primitives (button, card, tabs, select, switch, badge, input, slider)
    layout/         Sidebar, Header, DashboardLayout (persistent shell + route guard)
    dashboard/      KpiCard, ActivityFeed
    live/           CameraFeed
    incidents/      IncidentTable, FilterBar
    settings/       CameraSettings, ThresholdSettings, AlertRoutingSettings
  context/          AuthContext (mock auth)
  data/             mockData.js — shaped to mirror future MongoDB documents
  pages/            one file per route
  App.jsx           route definitions
  main.jsx          entry point + BrowserRouter
```

## Wiring up a real backend

Every page reads from `src/data/mockData.js`. To connect a Node/MongoDB API:

1. Replace the static imports (`CAMERAS`, `INCIDENTS`, etc.) with `fetch`/`axios` calls in each page or a small `src/api/` module.
2. Keep the same field names (`id`, `date`, `time`, `camera`, `type`, `severity`, `confidence`) so components don't need changes.
3. Swap `AuthContext`'s mock `login()` for a real POST to your auth endpoint and store a token instead of a plain user object.
