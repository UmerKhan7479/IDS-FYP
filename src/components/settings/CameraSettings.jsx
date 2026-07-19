import React, { useState } from "react";
import { Plus, Trash2, Video } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { DEFAULT_CAMERA_SOURCES } from "../../data/mockData";

export function CameraSettings() {
  const [cameras, setCameras] = useState(DEFAULT_CAMERA_SOURCES);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  const addCamera = () => {
    if (!name.trim() || !url.trim()) return;
    setCameras((prev) => [...prev, { id: Date.now(), name, url }]);
    setName("");
    setUrl("");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Camera sources</CardTitle>
        <CardDescription>Register RTSP streams for the AI detection pipeline to ingest.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2 mb-5">
          {cameras.map((cam) => (
            <div key={cam.id} className="flex items-center justify-between px-3.5 py-2.5 rounded-soc border border-soc-border bg-soc-elevated">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-soc bg-soc-bg border border-soc-border flex items-center justify-center shrink-0">
                  <Video size={14} className="text-soc-muted" />
                </div>
                <div className="min-w-0">
                  <p className="text-fluid-sm text-soc-text font-medium truncate">{cam.name}</p>
                  <p className="text-[10px] text-soc-muted font-mono truncate">{cam.url}</p>
                </div>
              </div>
              <button
                onClick={() => setCameras((prev) => prev.filter((c) => c.id !== cam.id))}
                className="p-1.5 rounded-soc hover:bg-critical/10 transition-colors shrink-0 ml-3"
              >
                <Trash2 size={14} className="text-critical" />
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-semibold text-soc-muted uppercase tracking-widest">Camera name</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rooftop — South" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-semibold text-soc-muted uppercase tracking-widest">RTSP URL</label>
            <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="rtsp://192.168.x.x:554/stream" className="font-mono text-xs" />
          </div>
        </div>
        <Button variant="accent" size="sm" onClick={addCamera}>
          <Plus size={14} /> Add camera source
        </Button>
      </CardContent>
    </Card>
  );
}
