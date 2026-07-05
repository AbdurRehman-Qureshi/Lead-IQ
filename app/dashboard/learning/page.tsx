"use client"
import { createFileRoute } from "@tanstack/react-router";
import { Target, CheckCircle2, RefreshCw } from "lucide-react";
import { Area, AreaChart, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { DUMMY_FACTOR_IMPACT, DUMMY_LEARNING_LOG, DUMMY_WON_LOST_DISTRIBUTION } from "@/utils/dummyData";
import { PageHeader, Card } from "@/components/leadiq/primitives";

export default function LearningPage() {
  return (
    <div>
      <PageHeader crumb="Closed-Loop Learning" title="Closed-Loop Learning" subtitle="Your scoring engine learns from real outcomes to get smarter every week." />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[
          { icon: <Target size={18} />, title: "1. Lead Scored", desc: "Scoring engine assigns 0-100 based on form answers." },
          { icon: <CheckCircle2 size={18} />, title: "2. Deal Outcome", desc: "GHL marks the deal as Won or Lost." },
          { icon: <RefreshCw size={18} />, title: "3. Model Updates", desc: "Weights auto-adjust to predict better next week." },
        ].map((s) => (
          <Card key={s.title}>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-9 w-9 rounded-lg bg-brand/10 text-brand grid place-items-center">{s.icon}</div>
              <div className="font-semibold">{s.title}</div>
            </div>
            <p className="text-sm text-text-secondary">{s.desc}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card>
          <div className="text-[10px] uppercase tracking-wider text-text-secondary mb-2">Deals Won</div>
          <div className="text-2xl font-bold text-success">14</div>
          <div className="text-xs text-text-secondary mt-1">Avg Score: 81</div>
        </Card>
        <Card>
          <div className="text-[10px] uppercase tracking-wider text-text-secondary mb-2">Deals Lost</div>
          <div className="text-2xl font-bold text-danger">22</div>
          <div className="text-xs text-text-secondary mt-1">Avg Score: 29</div>
        </Card>
        <Card>
          <div className="text-[10px] uppercase tracking-wider text-text-secondary mb-2">Accuracy Rate</div>
          <div className="text-2xl font-bold text-brand">78%</div>
          <div className="text-xs text-text-secondary mt-1">+4% vs last month</div>
        </Card>
        <Card>
          <div className="text-[10px] uppercase tracking-wider text-text-secondary mb-2">Confidence</div>
          <div className="text-2xl font-bold text-success">High</div>
          <div className="text-xs text-text-secondary mt-1">Based on 36 outcomes</div>
        </Card>
      </div>

      <Card title="Factor impact on closed deals" className="mb-6">
        <div className="overflow-x-auto -mx-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[10px] uppercase tracking-wider text-text-secondary border-b border-border">
                {["Factor", "Won Avg", "Lost Avg", "Correlation", "Impact"].map((h) => (
                  <th key={h} className="text-left font-medium px-3 py-3 first:pl-5 last:pr-5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DUMMY_FACTOR_IMPACT.map((f) => (
                <tr key={f.factor} className="border-b border-border hover:bg-[#1A1A26]">
                  <td className="px-5 py-3 font-medium">{f.factor}</td>
                  <td className="px-3 py-3 text-success font-semibold">{f.won}</td>
                  <td className="px-3 py-3 text-danger font-semibold">{f.lost}</td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs w-10">{f.correlation.toFixed(2)}</span>
                      <div className="flex-1 h-1.5 bg-surface rounded-full overflow-hidden max-w-[140px]">
                        <div className="h-full bg-brand rounded-full" style={{ width: `${f.correlation * 100}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full border text-[10px] font-semibold ${f.impact.includes("Very") ? "bg-success/10 text-success border-success/30" :
                      f.impact === "Medium" ? "bg-warning/10 text-warning border-warning/30" :
                        "bg-neutral/10 text-neutral border-neutral/30"
                      }`}>{f.impact}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="Learning log">
          <div className="space-y-4">
            {DUMMY_LEARNING_LOG.map((l) => (
              <div key={l.date} className="flex gap-4">
                <div className="text-xs text-text-secondary w-14 shrink-0 pt-0.5">{l.date}</div>
                <div className="flex-1">
                  <p className="text-sm">{l.desc}</p>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-success/10 text-success border border-success/30 text-[10px] font-semibold mt-2">Applied</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Won vs lost score distribution">
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DUMMY_WON_LOST_DISTRIBUTION}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" vertical={false} />
                <XAxis dataKey="score" stroke="#8B8B9E" fontSize={11} />
                <YAxis stroke="#8B8B9E" fontSize={11} />
                <Tooltip contentStyle={{ background: "#16161F", border: "1px solid #1E1E2E", borderRadius: 8 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="won" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
                <Area type="monotone" dataKey="lost" stroke="#EF4444" fill="#EF4444" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
