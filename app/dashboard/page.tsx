"use client";
import Link from "next/link";
import { DollarSign, TrendingUp, BarChart3, Target } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, CartesianGrid } from "recharts";
import { DUMMY_CAMPAIGNS, DUMMY_LEADS, DUMMY_METRICS, DUMMY_SCORE_DISTRIBUTION } from "@/utils/dummyData";
import { PageHeader, Card, MetricCard, LeadBadge, Avatar, ScoreBar } from "@/components/leadiq/primitives";

export default function Overview() {
  const chartData = DUMMY_CAMPAIGNS.map((c) => ({
    name: c.name.split(" — ")[0],
    Spend: c.spendNum,
    Revenue: c.revenueNum,
  }));
  const topLeads = [...DUMMY_LEADS].sort((a, b) => b.score - a.score).slice(0, 5);

  return (
    <div>
      <PageHeader crumb="Overview" title="Welcome back, James" subtitle="Here's how your campaigns are performing right now." />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MetricCard icon={<DollarSign size={18} />} label="Total Ad Spend" value={`$${DUMMY_METRICS.totalSpend.toLocaleString()}`} trend="8% vs last month" trendUp={false} />
        <MetricCard icon={<TrendingUp size={18} />} label="True Revenue" value={`$${DUMMY_METRICS.trueRevenue.toLocaleString()}`} trend="12% vs last month" accent="text-success" />
        <MetricCard icon={<BarChart3 size={18} />} label="True ROAS" value={`${DUMMY_METRICS.trueRoas}x`} trend="0.4x vs last month" accent="text-brand" />
        <MetricCard icon={<Target size={18} />} label="Cost / Closed Deal" value={`$${DUMMY_METRICS.costPerDeal}`} trend="$22 vs last month" trendUp={false} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6">
        <div className="lg:col-span-3">
          <Card title="Revenue attribution by campaign" right={<span className="text-xs text-text-secondary">Last 30 days</span>}>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E1E2E" vertical={false} />
                  <XAxis dataKey="name" stroke="#8B8B9E" fontSize={11} />
                  <YAxis stroke="#8B8B9E" fontSize={11} tickFormatter={(v: number) => `$${v}`} />
                  <Tooltip contentStyle={{ background: "#16161F", border: "1px solid #1E1E2E", borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="Spend" fill="#4F6EF7" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Revenue" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
        <div className="lg:col-span-2">
          <Card title="Lead quality breakdown">
            <div className="relative h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={DUMMY_SCORE_DISTRIBUTION} dataKey="value" innerRadius={60} outerRadius={90} stroke="none">
                    {DUMMY_SCORE_DISTRIBUTION.map((e) => <Cell key={e.name} fill={e.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "#16161F", border: "1px solid #1E1E2E", borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 grid place-items-center pointer-events-none">
                <div className="text-center">
                  <div className="text-2xl font-bold">142</div>
                  <div className="text-xs text-text-secondary">leads</div>
                </div>
              </div>
            </div>
            <div className="space-y-2 mt-2">
              {DUMMY_SCORE_DISTRIBUTION.map((s) => (
                <div key={s.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                    <span className="text-text-secondary">{s.name}</span>
                  </div>
                  <span className="font-medium">{s.value}%</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card
          title="Call these leads now"
          right={
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
          }
        >
          <div className="space-y-3">
            {topLeads.map((l) => (
              <div key={l.id} className="flex items-center gap-3 p-2 -mx-2 rounded-lg hover:bg-surface-2 transition-colors">
                <Avatar name={l.name} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{l.name}</div>
                  <div className="text-xs text-text-secondary truncate">{l.service}</div>
                </div>
                <LeadBadge label={l.label} />
                <div className="text-sm font-semibold text-success w-20 text-right">{l.expectedRev}</div>
              </div>
            ))}
          </div>
          <Link href="/dashboard/leads" className="block mt-4 text-xs text-brand hover:text-brand-light">View all leads →</Link>
        </Card>

        <Card title="Campaign performance">
          <div className="space-y-4">
            {DUMMY_CAMPAIGNS.map((c) => (
              <div key={c.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm">{c.name}</span>
                  <span className="text-sm font-semibold">{c.avgScore}</span>
                </div>
                <ScoreBar score={c.avgScore} />
                <div className="text-[11px] text-text-tertiary mt-1">Avg score · {c.leads} leads</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
