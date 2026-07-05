"use client"
import { createFileRoute } from "@tanstack/react-router";
import { AlertCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { DUMMY_CAMPAIGNS, DUMMY_PIPELINE } from "@/utils/dummyData";
import { PageHeader, Card } from "@/components/leadiq/primitives";

export default function AttributionPage() {
  const totalSpend = DUMMY_CAMPAIGNS.reduce((s, c) => s + c.spendNum, 0);
  const totalRev = DUMMY_CAMPAIGNS.reduce((s, c) => s + c.revenueNum, 0);
  const metaRev = Math.round(totalSpend * 4.2);
  const trueRoas = (totalRev / totalSpend).toFixed(2);
  const closedDeals = DUMMY_CAMPAIGNS.reduce((s, c) => s + c.closedDeals, 0);

  const chartData = DUMMY_CAMPAIGNS.map((c) => ({
    name: c.name.split(" — ")[0],
    "Meta ROAS": c.metaRoasNum,
    "True ROAS": c.trueRoasNum,
  }));

  const recommend = (roas: number) =>
    roas >= 3 ? { label: "Scale", color: "bg-success/10 text-success border-success/30" }
      : roas >= 1 ? { label: "Hold", color: "bg-warning/10 text-warning border-warning/30" }
        : { label: "Pause", color: "bg-danger/10 text-danger border-danger/30" };

  const maxStage = DUMMY_PIPELINE[0].count;

  return (
    <div>
      <PageHeader crumb="Attribution" title="True Revenue Attribution" subtitle="Connecting Meta Ads spend to actual closed deals in your GHL pipeline." />

      <div className="rounded-xl border border-brand/30 bg-brand/5 p-4 mb-6 flex items-start gap-3 border-l-4 border-l-brand">
        <AlertCircle size={18} className="text-brand mt-0.5 shrink-0" />
        <div className="text-sm">
          <span className="font-semibold">Meta reports 4.2x ROAS.</span>{" "}
          Your actual ROAS based on closed deals is <span className="font-semibold text-brand">{trueRoas}x</span>.
          You're over-reporting by <span className="font-semibold text-danger">{Math.round(((4.2 - parseFloat(trueRoas)) / 4.2) * 100)}%</span>.
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 mb-6">
        {[
          { l: "Total Spend", v: `$${totalSpend.toLocaleString()}` },
          { l: "Meta Reported", v: `$${metaRev.toLocaleString()}`, cls: "text-text-secondary" },
          { l: "Actual Revenue", v: `$${totalRev.toLocaleString()}`, cls: "text-success" },
          { l: "True ROAS", v: `${trueRoas}x`, cls: "text-brand" },
          { l: "Cost/Deal", v: `$${Math.round(totalSpend / Math.max(closedDeals, 1))}` },
          { l: "Pipeline Value", v: "$24,000", cls: "text-warning" },
        ].map((k) => (
          <div key={k.l} className="rounded-xl bg-card border border-border p-3.5">
            <div className="text-[10px] uppercase tracking-wider text-text-secondary mb-1.5">{k.l}</div>
            <div className={`text-xl font-bold ${k.cls ?? ""}`}>{k.v}</div>
          </div>
        ))}
      </div>

      <Card title="Attribution by campaign" className="mb-6">
        <div className="overflow-x-auto -mx-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[10px] uppercase tracking-wider text-text-secondary border-b border-border">
                {["Campaign", "Spend", "Leads", "Avg Score", "Closed", "Revenue", "Meta ROAS", "True ROAS", "Action"].map((h) => (
                  <th key={h} className="text-left font-medium px-3 py-3 first:pl-5 last:pr-5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DUMMY_CAMPAIGNS.map((c) => {
                const r = recommend(c.trueRoasNum);
                const borderClass = c.trueRoasNum >= 3 ? "border-l-2 border-l-success" : c.trueRoasNum < 1 ? "border-l-2 border-l-danger" : "";
                return (
                  <tr key={c.name} className={`border-b border-border hover:bg-[#1A1A26] ${borderClass}`}>
                    <td className="px-5 py-3 font-medium">{c.name}</td>
                    <td className="px-3 py-3">{c.spend}</td>
                    <td className="px-3 py-3">{c.leads}</td>
                    <td className="px-3 py-3 font-semibold">{c.avgScore}</td>
                    <td className="px-3 py-3">{c.closedDeals}</td>
                    <td className="px-3 py-3 text-success font-semibold">{c.revenue}</td>
                    <td className="px-3 py-3 text-text-secondary">{c.metaRoasNum.toFixed(1)}x</td>
                    <td className="px-3 py-3 text-brand font-semibold">{c.trueRoas}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full border text-[10px] font-semibold ${r.color}`}>{r.label}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="Meta's numbers vs reality" className="mb-6">
        <div className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" vertical={false} />
              <XAxis dataKey="name" stroke="#8B8B9E" fontSize={11} />
              <YAxis stroke="#8B8B9E" fontSize={11} tickFormatter={(v) => `${v}x`} />
              <Tooltip contentStyle={{ background: "#16161F", border: "1px solid #1E1E2E", borderRadius: 8 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Meta ROAS" fill="#4F6EF7" radius={[4, 4, 0, 0]} />
              <Bar dataKey="True ROAS" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card title="Pipeline funnel">
        <div className="flex items-end gap-1 overflow-x-auto py-4">
          {DUMMY_PIPELINE.map((s, i) => {
            const pct = (s.count / maxStage) * 100;
            const hue = 220 - (i / DUMMY_PIPELINE.length) * 80;
            return (
              <div key={s.stage} className="flex-1 min-w-[100px] text-center">
                <div className="text-lg font-bold mb-2">{s.count.toLocaleString()}</div>
                <div
                  className="mx-auto rounded-md transition-all"
                  style={{
                    width: "100%",
                    height: `${Math.max(pct * 1.6, 30)}px`,
                    background: `linear-gradient(180deg, hsl(${hue}, 70%, 55%), hsl(${hue}, 70%, 35%))`,
                    clipPath: i < DUMMY_PIPELINE.length - 1 ? "polygon(0 0, 100% 0, 92% 100%, 8% 100%)" : undefined,
                  }}
                />
                <div className="text-[11px] text-text-secondary mt-2">{s.stage}</div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
