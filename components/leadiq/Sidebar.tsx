"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Star, BarChart3, Link2, RefreshCw, Plug, Settings, Zap } from "lucide-react";

const nav = [
  { to: "/dashboard", label: "Overview", icon: LayoutGrid },
  { to: "/dashboard/leads", label: "Lead Scoring", icon: Star },
  { to: "/dashboard/campaigns", label: "Campaigns", icon: BarChart3 },
  { to: "/dashboard/attribution", label: "Attribution", icon: Link2 },
  { to: "/dashboard/learning", label: "Closed-Loop", icon: RefreshCw },
];

const navBottom = [
  { to: "/dashboard/connect", label: "Connect Accounts", icon: Plug },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const path = usePathname();
  const isActive = (to: string) => (to === "/dashboard" ? path === "/dashboard" : path?.startsWith(to));

  return (
    <aside className="sticky top-14 h-[calc(100vh-3.5rem)] w-[220px] shrink-0 border-r border-border bg-background flex flex-col z-40">
      <div className="px-3 py-4 flex-1 overflow-y-auto">
        <div className="text-[10px] font-medium tracking-[0.12em] uppercase text-text-tertiary px-3 mb-2">Menu</div>
        <nav className="space-y-0.5">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                href={item.to}
                className={`flex items-center gap-3 h-10 px-3 rounded-md text-[13px] transition-colors duration-150 ${
                  active
                    ? "bg-brand/10 text-brand border-l-2 border-brand pl-[10px]"
                    : "text-text-secondary hover:bg-surface-2 hover:text-foreground"
                }`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="h-px bg-border my-4" />

        <nav className="space-y-0.5">
          {navBottom.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                href={item.to}
                className={`flex items-center gap-3 h-10 px-3 rounded-md text-[13px] transition-colors duration-150 ${
                  active
                    ? "bg-brand/10 text-brand border-l-2 border-brand pl-[10px]"
                    : "text-text-secondary hover:bg-surface-2 hover:text-foreground"
                }`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-3">
        <div
          className="rounded-xl p-4 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(79,110,247,0.15), rgba(79,110,247,0.02))",
            border: "1px solid rgba(79,110,247,0.3)",
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Zap size={14} className="text-brand" />
            <span className="text-[11px] font-medium tracking-wider uppercase text-brand">Pro Plan</span>
          </div>
          <div className="text-xs text-text-secondary mb-3">7 days left in trial</div>
          <button className="w-full h-8 rounded-md bg-brand hover:bg-brand-light text-white text-xs font-medium transition-colors">
            Upgrade
          </button>
        </div>
      </div>
    </aside>
  );
}
