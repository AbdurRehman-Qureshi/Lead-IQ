"use client"

import { createFileRoute } from "@tanstack/react-router";
import { DUMMY_CAMPAIGNS } from "@/utils/dummyData";
import { PageHeader, Card, ScoreBar } from "@/components/leadiq/primitives";

function recommendation(c: typeof DUMMY_CAMPAIGNS[number]) {
  if (c.avgScore >= 70 && c.trueRoasNum >= 3) return { label: "Scale Budget", color: "bg-success/10 text-success border-success/30" };
  if (c.avgScore >= 50) return { label: "Optimize", color: "bg-warning/10 text-warning border-warning/30" };
  return { label: "Pause Campaign", color: "bg-danger/10 text-danger border-danger/30" };
}

export default function CampaignsPage() {
  const best = [...DUMMY_CAMPAIGNS].sort((a, b) => b.avgScore - a.avgScore)[0];
  const worst = [...DUMMY_CAMPAIGNS].sort((a, b) => a.avgScore - b.avgScore)[0];
  const avgScore = Math.round(DUMMY_CAMPAIGNS.reduce((s, c) => s + c.avgScore, 0) / DUMMY_CAMPAIGNS.length);

  return (
    <div>
      <PageHeader crumb="Campaigns" title="Campaign Quality" subtitle="See which Meta campaigns produce qualified leads — not just cheap ones." />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card><div className="text-[10px] uppercase tracking-wider text-text-secondary mb-2">Total Campaigns</div><div className="text-2xl font-bold">{DUMMY_CAMPAIGNS.length}</div></Card>
        <Card><div className="text-[10px] uppercase tracking-wider text-text-secondary mb-2">Avg Lead Score</div><div className="text-2xl font-bold">{avgScore}</div></Card>
        <Card><div className="text-[10px] uppercase tracking-wider text-text-secondary mb-2">Best Campaign</div><div className="text-sm font-semibold">{best.name}</div><div className="text-xs text-success mt-1">{best.avgScore} avg</div></Card>
        <Card><div className="text-[10px] uppercase tracking-wider text-text-secondary mb-2">Worst Campaign</div><div className="text-sm font-semibold">{worst.name}</div><div className="text-xs text-danger mt-1">{worst.avgScore} avg</div></Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {DUMMY_CAMPAIGNS.map((c) => (
          <Card key={c.name}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-base font-semibold">{c.name}</h3>
                <div className="text-xs text-text-secondary mt-1">Meta Ads · {c.status}</div>
              </div>
              <span className={`inline-flex items-center px-2.5 py-1 rounded-full border text-[10px] font-semibold ${c.status === "Active" ? "bg-success/10 text-success border-success/30" : "bg-neutral/10 text-neutral border-neutral/30"}`}>
                {c.status}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3 mb-4">
              {[["Spend", c.spend], ["Leads", c.leads.toString()], ["CPC", c.cpc], ["CPL", c.cpl]].map(([l, v]) => (
                <div key={l}>
                  <div className="text-[10px] uppercase tracking-wider text-text-secondary">{l}</div>
                  <div className="text-sm font-semibold mt-1">{v}</div>
                </div>
              ))}
            </div>

            <div className="h-px bg-border my-4" />

            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-text-secondary">Avg Lead Score</span>
              <span className="text-2xl font-bold" style={{ color: c.avgScore >= 70 ? "#10B981" : c.avgScore >= 50 ? "#F59E0B" : "#EF4444" }}>{c.avgScore}</span>
            </div>
            <ScoreBar score={c.avgScore} />

            <div className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-border">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-text-secondary">Closed</div>
                <div className="text-sm font-semibold mt-1">{c.closedDeals}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-text-secondary">Revenue</div>
                <div className="text-sm font-semibold text-success mt-1">{c.revenue}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-text-secondary">True ROAS</div>
                <div className="text-sm font-semibold text-brand mt-1">{c.trueRoas}</div>
              </div>
            </div>

            <a className="block mt-4 text-xs text-brand hover:text-brand-light cursor-pointer">View leads from this campaign →</a>
          </Card>
        ))}
      </div>

      <Card title="Campaign comparison">
        <div className="overflow-x-auto -mx-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[10px] uppercase tracking-wider text-text-secondary border-b border-border">
                {["Campaign", "Spend", "Leads", "CPL", "Avg Score", "Closed", "Revenue", "True ROAS", "Recommendation"].map((h) => (
                  <th key={h} className="text-left font-medium px-3 py-3 first:pl-5 last:pr-5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DUMMY_CAMPAIGNS.map((c) => {
                const r = recommendation(c);
                return (
                  <tr key={c.name} className="border-b border-border hover:bg-[#1A1A26]">
                    <td className="px-5 py-3 font-medium">{c.name}</td>
                    <td className="px-3 py-3">{c.spend}</td>
                    <td className="px-3 py-3">{c.leads}</td>
                    <td className="px-3 py-3">{c.cpl}</td>
                    <td className="px-3 py-3 font-semibold" style={{ color: c.avgScore >= 70 ? "#10B981" : c.avgScore >= 50 ? "#F59E0B" : "#EF4444" }}>{c.avgScore}</td>
                    <td className="px-3 py-3">{c.closedDeals}</td>
                    <td className="px-3 py-3 text-success font-semibold">{c.revenue}</td>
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
    </div>
  );
}
