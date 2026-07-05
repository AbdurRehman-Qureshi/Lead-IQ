"use client"
import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Download, Phone, Mail, X } from "lucide-react";
import { DUMMY_LEADS, type Lead, type LeadLabel } from "@/utils/dummyData";
import { PageHeader, Card, LeadBadge, Avatar, ScoreBar, ScoreCircle, CampaignBadge } from "@/components/leadiq/primitives";

export default function LeadsPage() {
  const [query, setQuery] = useState("");
  const [labelFilter, setLabelFilter] = useState<LeadLabel | "ALL">("ALL");
  const [selected, setSelected] = useState<Lead | null>(null);

  const filtered = useMemo(
    () =>
      DUMMY_LEADS.filter(
        (l) =>
          (labelFilter === "ALL" || l.label === labelFilter) &&
          (query === "" || l.name.toLowerCase().includes(query.toLowerCase()) || l.email.toLowerCase().includes(query.toLowerCase()))
      ),
    [query, labelFilter]
  );

  const counts = {
    HOT: DUMMY_LEADS.filter((l) => l.label === "HOT").length,
    WARM: DUMMY_LEADS.filter((l) => l.label === "WARM").length,
    COLD: DUMMY_LEADS.filter((l) => l.label === "COLD").length,
    JUNK: DUMMY_LEADS.filter((l) => l.label === "JUNK").length,
  };

  return (
    <div>
      <PageHeader crumb="Lead Scoring" title="Lead Scoring" subtitle="Prioritize outreach with AI-scored leads from your Meta campaigns." />

      <Card className="mb-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-60">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, email..."
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-surface-2 border border-border focus:border-brand outline-none text-sm"
            />
          </div>
          <select
            value={labelFilter}
            onChange={(e) => setLabelFilter(e.target.value as any)}
            className="h-9 px-3 rounded-lg bg-surface-2 border border-border text-sm"
          >
            <option value="ALL">All Labels</option>
            <option value="HOT">HOT</option>
            <option value="WARM">WARM</option>
            <option value="COLD">COLD</option>
            <option value="JUNK">JUNK</option>
          </select>
          <select className="h-9 px-3 rounded-lg bg-surface-2 border border-border text-sm">
            <option>All Campaigns</option>
          </select>
          <select className="h-9 px-3 rounded-lg bg-surface-2 border border-border text-sm">
            <option>Last 30 days</option>
          </select>
          <button className="ml-auto inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-border hover:border-border-hover text-sm">
            <Download size={14} /> Export CSV
          </button>
        </div>
      </Card>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-4">
        {([
          ["HOT", counts.HOT, "text-success"],
          ["WARM", counts.WARM, "text-warning"],
          ["COLD", counts.COLD, "text-neutral"],
          ["JUNK", counts.JUNK, "text-danger"],
          ["Total", DUMMY_LEADS.length, "text-foreground"],
        ] as const).map(([label, value, cls]) => (
          <div key={label} className="rounded-xl bg-card border border-border p-3.5">
            <div className="text-[10px] uppercase tracking-wider text-text-secondary mb-1">{label} Leads</div>
            <div className={`text-2xl font-bold ${cls}`}>{value}</div>
          </div>
        ))}
      </div>

      <Card>
        <div className="overflow-x-auto -mx-5">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[10px] uppercase tracking-wider text-text-secondary border-b border-border">
                <th className="text-left font-medium px-5 py-3">Lead</th>
                <th className="text-left font-medium py-3">Score</th>
                <th className="text-left font-medium py-3">Label</th>
                <th className="text-left font-medium py-3">Close Prob</th>
                <th className="text-left font-medium py-3">Expected Rev</th>
                <th className="text-left font-medium py-3">Campaign</th>
                <th className="text-left font-medium py-3">Service</th>
                <th className="text-left font-medium py-3">Received</th>
                <th className="text-right font-medium px-5 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((l) => (
                <tr key={l.id} onClick={() => setSelected(l)} className="border-b border-border hover:bg-[#1A1A26] transition-colors cursor-pointer">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={l.name} />
                      <div>
                        <div className="font-medium">{l.name}</div>
                        <div className="text-xs text-text-secondary">{l.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 w-32">
                    <div className="font-bold text-base">{l.score}</div>
                    <div className="mt-1.5"><ScoreBar score={l.score} /></div>
                  </td>
                  <td className="py-3"><LeadBadge label={l.label} /></td>
                  <td className="py-3">{l.closeProb}</td>
                  <td className="py-3 text-success font-semibold">{l.expectedRev}</td>
                  <td className="py-3"><CampaignBadge name={l.campaign} /></td>
                  <td className="py-3 text-text-secondary">{l.service}</td>
                  <td className="py-3 text-text-secondary">{l.received}</td>
                  <td className="px-5 py-3 text-right">
                    <div className="inline-flex gap-1">
                      <button onClick={(e) => e.stopPropagation()} className="h-8 w-8 grid place-items-center rounded-md hover:bg-surface text-text-secondary hover:text-foreground"><Phone size={14} /></button>
                      <button onClick={(e) => e.stopPropagation()} className="h-8 w-8 grid place-items-center rounded-md hover:bg-surface text-text-secondary hover:text-foreground"><Mail size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="text-center py-12 text-text-secondary">No leads match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between pt-4 text-xs text-text-secondary">
          <span>Showing 1-{filtered.length} of {DUMMY_LEADS.length} leads</span>
          <div className="flex gap-2">
            <button className="px-3 h-7 rounded-md border border-border hover:border-border-hover">Prev</button>
            <button className="px-3 h-7 rounded-md border border-border hover:border-border-hover">Next</button>
          </div>
        </div>
      </Card>

      {selected && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setSelected(null)} />
          <aside className="fixed right-0 top-0 bottom-0 w-[360px] bg-card border-l border-border z-50 overflow-y-auto animate-fade-up">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar name={selected.name} />
                <div>
                  <div className="font-semibold">{selected.name}</div>
                  <div className="text-xs text-text-secondary">{selected.email}</div>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="h-8 w-8 grid place-items-center rounded-md hover:bg-surface-2"><X size={16} /></button>
            </div>

            <div className="p-5 flex justify-center"><ScoreCircle score={selected.score} size={120} /></div>

            <div className="px-5 pb-5">
              <h4 className="text-xs uppercase tracking-wider text-text-secondary mb-3">Score Breakdown</h4>
              {[
                ["Budget", selected.breakdown.budget, 40],
                ["Timeline", selected.breakdown.timeline, 25],
                ["Service", selected.breakdown.service, 20],
                ["Contact", selected.breakdown.contact, 15],
              ].map(([label, val, max]) => (
                <div key={label as string} className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-text-secondary">{label as string}</span>
                    <span className="font-medium">{val as number}/{max as number}</span>
                  </div>
                  <div className="h-1.5 bg-surface rounded-full overflow-hidden">
                    <div className="h-full bg-brand rounded-full" style={{ width: `${((val as number) / (max as number)) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="px-5 pb-5">
              <h4 className="text-xs uppercase tracking-wider text-text-secondary mb-3">Lead Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-text-secondary">Campaign</span><span>{selected.campaign}</span></div>
                <div className="flex justify-between"><span className="text-text-secondary">Service</span><span>{selected.service}</span></div>
                <div className="flex justify-between"><span className="text-text-secondary">Close Prob</span><span>{selected.closeProb}</span></div>
                <div className="flex justify-between"><span className="text-text-secondary">Expected Rev</span><span className="text-success font-semibold">{selected.expectedRev}</span></div>
                <div className="flex justify-between"><span className="text-text-secondary">Received</span><span>{selected.received}</span></div>
              </div>
            </div>

            <div className="px-5 pb-5 space-y-2">
              <h4 className="text-xs uppercase tracking-wider text-text-secondary mb-3">GHL Actions</h4>
              <button className="w-full h-10 rounded-lg bg-brand hover:bg-brand-light text-white text-sm font-medium">Add to Pipeline</button>
              <button className="w-full h-10 rounded-lg border border-border hover:border-border-hover text-sm">Trigger Workflow</button>
            </div>
          </aside>
        </>
      )}
    </div>
  );
}
