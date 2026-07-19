import React, { useState } from "react";
import { Mail, MessageSquare, Smartphone, Webhook } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/card";
import { Switch } from "../ui/switch";
import { Input } from "../ui/input";
import { Select } from "../ui/select";

function ChannelRow({ icon: Icon, label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-soc bg-soc-elevated border border-soc-border flex items-center justify-center">
          <Icon size={14} className={checked ? "text-accent" : "text-soc-muted"} />
        </div>
        <div>
          <p className="text-fluid-sm text-soc-text font-medium">{label}</p>
          <p className="text-[11px] text-soc-muted">{description}</p>
        </div>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

export function AlertRoutingSettings() {
  const [channels, setChannels] = useState({ email: true, sms: false, push: true, webhook: false });
  const [recipient, setRecipient] = useState("ops-team@IDS.io");
  const [minSeverity, setMinSeverity] = useState("High & Critical");

  const setChannel = (key, val) => setChannels((prev) => ({ ...prev, [key]: val }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notification routing</CardTitle>
        <CardDescription>Choose how and when alerts reach your team.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="divide-y divide-soc-border">
          <ChannelRow icon={Mail} label="Email alerts" description="Send incident summaries to the ops mailbox" checked={channels.email} onChange={(v) => setChannel("email", v)} />
          <ChannelRow icon={MessageSquare} label="SMS alerts" description="Text critical incidents to on-call staff" checked={channels.sms} onChange={(v) => setChannel("sms", v)} />
          <ChannelRow icon={Smartphone} label="Mobile push" description="Push to the IDS mobile app" checked={channels.push} onChange={(v) => setChannel("push", v)} />
          <ChannelRow icon={Webhook} label="Webhook" description="POST incident payloads to an external endpoint" checked={channels.webhook} onChange={(v) => setChannel("webhook", v)} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 pt-5 border-t border-soc-border">
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-semibold text-soc-muted uppercase tracking-widest">Primary recipient</label>
            <Input value={recipient} onChange={(e) => setRecipient(e.target.value)} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-semibold text-soc-muted uppercase tracking-widest">Notify on</label>
            <Select
              value={minSeverity}
              onChange={setMinSeverity}
              options={[
                { value: "All severities", label: "All severities" },
                { value: "High & Critical", label: "High & Critical" },
                { value: "Critical only", label: "Critical only" },
              ]}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
