import { type ReactNode } from "react";
import type { LeadLabel } from "@/utils/dummyData";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export function PageHeader({ crumb, title, subtitle }: { crumb: string; title: string; subtitle: string }) {
  return (
    <div className="mb-6 animate-fade-up">
      <div className="text-xs text-text-secondary mb-2">Dashboard &nbsp;›&nbsp; {crumb}</div>
      <h1 className="text-[22px] font-semibold text-foreground">{title}</h1>
      <p className="text-sm text-text-secondary mt-1">{subtitle}</p>
    </div>
  );
}

export function Card({ children, className = "", title, right }: { children: ReactNode; className?: string; title?: string; right?: ReactNode }) {
  return (
    <div className={`rounded-xl bg-card border border-border p-5 transition-all duration-200 hover:border-border-hover ${className}`}>
      {(title || right) && (
        <div className="flex items-center justify-between mb-4">
          {title && <h3 className="text-[15px] font-semibold text-foreground">{title}</h3>}
          {right}
        </div>
      )}
      {children}
    </div>
  );
}

export function MetricCard({
  icon,
  label,
  value,
  trend,
  trendUp = true,
  accent,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
  accent?: string;
}) {
  return (
    <div className="rounded-xl bg-card border border-border p-5 transition-all duration-200 hover:border-border-hover hover:scale-[1.005]">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] font-medium tracking-wider uppercase text-text-secondary">{label}</span>
        <span className={accent ?? "text-text-tertiary"}>{icon}</span>
      </div>
      <div className="text-[32px] font-bold leading-none">{value}</div>
      {trend && (
        <div className={`mt-3 flex items-center gap-1 text-xs ${trendUp ? "text-success" : "text-danger"}`}>
          {trendUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          <span>{trend}</span>
        </div>
      )}
    </div>
  );
}

const labelStyles: Record<LeadLabel, string> = {
  HOT: "bg-success/10 text-success border-success/30",
  WARM: "bg-warning/10 text-warning border-warning/30",
  COLD: "bg-neutral/10 text-neutral border-neutral/30",
  JUNK: "bg-danger/10 text-danger border-danger/30",
};

export function LeadBadge({ label }: { label: LeadLabel }) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full border text-[11px] font-semibold tracking-wide ${labelStyles[label]}`}>
      {label}
    </span>
  );
}

export function CampaignBadge({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-brand/10 text-brand text-[11px] font-medium">
      {name}
    </span>
  );
}

export function ScoreCircle({ score, size = 96 }: { score: number; size?: number }) {
  const color = score >= 75 ? "#10B981" : score >= 50 ? "#F59E0B" : score >= 25 ? "#6B7280" : "#EF4444";
  const label = score >= 75 ? "HOT" : score >= 50 ? "WARM" : score >= 25 ? "COLD" : "JUNK";
  const r = (size - 10) / 2;
  const c = 2 * Math.PI * r;
  const dash = (score / 100) * c;
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#1E1E2E" strokeWidth="5" fill="none" />
        <circle
          cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth="5" fill="none"
          strokeDasharray={`${dash} ${c}`} strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className="text-2xl font-bold leading-none">{score}</div>
          <div className="text-[10px] font-semibold mt-1" style={{ color }}>{label}</div>
        </div>
      </div>
    </div>
  );
}

export function Avatar({ name }: { name: string }) {
  const initials = name.split(" ").map((n) => n[0]).slice(0, 2).join("");
  const colors = ["#4F6EF7", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899"];
  const color = colors[name.length % colors.length];
  return (
    <div className="h-8 w-8 rounded-full grid place-items-center text-[12px] font-semibold text-white shrink-0" style={{ background: color }}>
      {initials}
    </div>
  );
}

export function ScoreBar({ score }: { score: number }) {
  const color = score >= 75 ? "#10B981" : score >= 50 ? "#F59E0B" : score >= 25 ? "#6B7280" : "#EF4444";
  return (
    <div className="h-1.5 w-full rounded-full bg-surface overflow-hidden">
      <div className="h-full rounded-full" style={{ width: `${score}%`, background: color }} />
    </div>
  );
}
