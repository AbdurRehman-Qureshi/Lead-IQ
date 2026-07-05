"use client";

import { useTransition, useState } from "react";
import { Loader2 } from "lucide-react";
import { Card } from "@/components/leadiq/primitives";
import { updateProfileAction, updateWorkspaceAction, updateNotificationsAction } from "./actions";

export function ProfileForm({ defaultName, email }: { defaultName: string; email: string }) {
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    startTransition(async () => {
      setStatus("idle");
      const result = await updateProfileAction(formData);
      if (result.error) {
        setStatus("error");
      } else {
        setStatus("success");
        setTimeout(() => setStatus("idle"), 2000);
      }
    });
  };

  return (
    <Card title="Profile">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="text-xs text-text-secondary block mb-1.5">Full name</label>
          <input 
            name="fullName"
            defaultValue={defaultName} 
            required
            className="w-full h-10 px-3 rounded-lg bg-surface-2 border border-border outline-none text-sm focus:border-brand transition-colors" 
          />
        </div>
        <div>
          <label className="text-xs text-text-secondary block mb-1.5">Email (Read-only)</label>
          <input 
            defaultValue={email} 
            disabled 
            className="w-full h-10 px-3 rounded-lg bg-surface-2/50 border border-border outline-none text-sm text-text-secondary cursor-not-allowed" 
          />
        </div>
        <div className="pt-2 flex items-center justify-between">
          <button 
            type="submit"
            disabled={isPending}
            className="h-10 px-4 rounded-lg bg-brand hover:bg-brand-light text-white text-sm font-medium inline-flex items-center gap-2 disabled:opacity-60 transition-colors"
          >
            {isPending && <Loader2 size={14} className="animate-spin" />}
            Save changes
          </button>
          
          {status === "success" && <span className="text-success text-sm animate-fade-in">Saved successfully!</span>}
          {status === "error" && <span className="text-error text-sm animate-fade-in">Failed to save.</span>}
        </div>
      </form>
    </Card>
  );
}

export function WorkspaceForm({ defaultName, defaultTimezone }: { defaultName: string; defaultTimezone: string }) {
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    startTransition(async () => {
      setStatus("idle");
      const result = await updateWorkspaceAction(formData);
      if (result.error) {
        setStatus("error");
      } else {
        setStatus("success");
        setTimeout(() => setStatus("idle"), 2000);
      }
    });
  };

  return (
    <Card title="Workspace">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="text-xs text-text-secondary block mb-1.5">Agency name</label>
          <input 
            name="name"
            defaultValue={defaultName} 
            required
            className="w-full h-10 px-3 rounded-lg bg-surface-2 border border-border outline-none text-sm focus:border-brand transition-colors" 
          />
        </div>
        <div>
          <label className="text-xs text-text-secondary block mb-1.5">Timezone</label>
          <select 
            name="timezone"
            defaultValue={defaultTimezone}
            className="w-full h-10 px-3 rounded-lg bg-surface-2 border border-border outline-none text-sm focus:border-brand transition-colors"
          >
            <option value="America/New_York">America/New_York</option>
            <option value="America/Los_Angeles">America/Los_Angeles</option>
            <option value="Europe/London">Europe/London</option>
            <option value="UTC">UTC</option>
          </select>
        </div>
        <div className="pt-2 flex items-center justify-between">
          <button 
            type="submit"
            disabled={isPending}
            className="h-10 px-4 rounded-lg bg-brand hover:bg-brand-light text-white text-sm font-medium inline-flex items-center gap-2 disabled:opacity-60 transition-colors"
          >
            {isPending && <Loader2 size={14} className="animate-spin" />}
            Save changes
          </button>
          
          {status === "success" && <span className="text-success text-sm animate-fade-in">Saved successfully!</span>}
          {status === "error" && <span className="text-error text-sm animate-fade-in">Failed to save.</span>}
        </div>
      </form>
    </Card>
  );
}

export function NotificationsForm({ defaultPrefs }: { defaultPrefs: Record<string, boolean> }) {
  const [prefs, setPrefs] = useState(defaultPrefs);
  const [isPending, startTransition] = useTransition();

  const handleToggle = (key: string) => {
    const updated = { ...prefs, [key]: !prefs[key] };
    setPrefs(updated);

    startTransition(async () => {
      await updateNotificationsAction(updated);
    });
  };

  const options = [
    { key: "newHotLead", label: "New HOT lead" },
    { key: "dailySummary", label: "Daily summary" },
    { key: "weeklyInsights", label: "Weekly insights" },
  ];

  return (
    <Card title="Notifications">
      <div className="relative">
        {isPending && (
          <div className="absolute inset-0 bg-card/50 z-10 flex items-center justify-center rounded-xl">
             <Loader2 size={18} className="animate-spin text-brand" />
          </div>
        )}
        {options.map((opt) => {
          const v = prefs[opt.key] ?? false;
          return (
            <div key={opt.key} className="flex items-center justify-between py-2.5 border-b border-border last:border-0">
              <span className="text-sm">{opt.label}</span>
              <button 
                type="button"
                onClick={() => handleToggle(opt.key)}
                className={`h-5 w-9 rounded-full transition-colors ${v ? "bg-brand" : "bg-surface"} relative cursor-pointer outline-none focus:ring-2 focus:ring-brand/50`}
              >
                <div className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${v ? "left-[18px]" : "left-0.5"}`} />
              </button>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
