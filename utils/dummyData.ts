export type LeadLabel = "HOT" | "WARM" | "COLD" | "JUNK";

export interface Lead {
  id: string;
  name: string;
  email: string;
  score: number;
  label: LeadLabel;
  closeProb: string;
  expectedRev: string;
  expectedRevNum: number;
  campaign: string;
  service: string;
  received: string;
  breakdown: { budget: number; timeline: number; service: number; contact: number };
}

export const DUMMY_LEADS: Lead[] = [
  { id: "1", name: "James Carter", email: "james@lawfirm.com", score: 94, label: "HOT", closeProb: "52%", expectedRev: "$4,200", expectedRevNum: 4200, campaign: "Summer — Broad", service: "Dental Implants", received: "12 min ago", breakdown: { budget: 36, timeline: 25, service: 20, contact: 13 } },
  { id: "2", name: "Sarah Mitchell", email: "sarah@gmail.com", score: 89, label: "HOT", closeProb: "45%", expectedRev: "$3,600", expectedRevNum: 3600, campaign: "Retargeting — Visitors", service: "Invisalign", received: "1 hour ago", breakdown: { budget: 34, timeline: 24, service: 19, contact: 12 } },
  { id: "3", name: "Marcus Thompson", email: "marcus@company.com", score: 82, label: "HOT", closeProb: "40%", expectedRev: "$2,800", expectedRevNum: 2800, campaign: "Lookalike — Buyers", service: "Veneers", received: "3 hours ago", breakdown: { budget: 31, timeline: 22, service: 18, contact: 11 } },
  { id: "4", name: "Priya Mehta", email: "priya@hotmail.com", score: 67, label: "WARM", closeProb: "28%", expectedRev: "$1,400", expectedRevNum: 1400, campaign: "Summer — Broad", service: "Teeth Whitening", received: "5 hours ago", breakdown: { budget: 24, timeline: 18, service: 15, contact: 10 } },
  { id: "5", name: "David Chen", email: "david@business.com", score: 61, label: "WARM", closeProb: "22%", expectedRev: "$1,100", expectedRevNum: 1100, campaign: "Cold — Interest", service: "Invisalign", received: "8 hours ago", breakdown: { budget: 22, timeline: 16, service: 14, contact: 9 } },
  { id: "6", name: "Amy Rodriguez", email: "amy@yahoo.com", score: 54, label: "WARM", closeProb: "18%", expectedRev: "$900", expectedRevNum: 900, campaign: "Retargeting — Visitors", service: "General Checkup", received: "1 day ago", breakdown: { budget: 19, timeline: 14, service: 12, contact: 9 } },
  { id: "7", name: "Tom Bradley", email: "tom@outlook.com", score: 38, label: "COLD", closeProb: "8%", expectedRev: "$400", expectedRevNum: 400, campaign: "Cold — Interest", service: "Teeth Whitening", received: "1 day ago", breakdown: { budget: 12, timeline: 10, service: 9, contact: 7 } },
  { id: "8", name: "Lisa Park", email: "lisa@gmail.com", score: 29, label: "COLD", closeProb: "5%", expectedRev: "$250", expectedRevNum: 250, campaign: "Cold — Interest", service: "General Checkup", received: "2 days ago", breakdown: { budget: 10, timeline: 8, service: 6, contact: 5 } },
  { id: "9", name: "Test User", email: "test@test.com", score: 12, label: "JUNK", closeProb: "1%", expectedRev: "$0", expectedRevNum: 0, campaign: "Cold — Interest", service: "General Checkup", received: "2 days ago", breakdown: { budget: 3, timeline: 2, service: 4, contact: 3 } },
  { id: "10", name: "Rachel Kim", email: "rachel@gmail.com", score: 76, label: "HOT", closeProb: "35%", expectedRev: "$2,100", expectedRevNum: 2100, campaign: "Summer — Broad", service: "Veneers", received: "2 days ago", breakdown: { budget: 28, timeline: 20, service: 17, contact: 11 } },
];

export interface Campaign {
  name: string;
  status: "Active" | "Paused";
  spend: string;
  spendNum: number;
  leads: number;
  cpc: string;
  cpl: string;
  avgScore: number;
  closedDeals: number;
  revenue: string;
  revenueNum: number;
  trueRoas: string;
  trueRoasNum: number;
  metaRoasNum: number;
  quality: "HIGH" | "MEDIUM" | "LOW";
}

export const DUMMY_CAMPAIGNS: Campaign[] = [
  { name: "Summer Sale — Broad", status: "Active", spend: "$800", spendNum: 800, leads: 20, cpc: "$1.20", cpl: "$40", avgScore: 88, closedDeals: 4, revenue: "$4,000", revenueNum: 4000, trueRoas: "5.0x", trueRoasNum: 5.0, metaRoasNum: 6.2, quality: "HIGH" },
  { name: "Retargeting — Visitors", status: "Active", spend: "$600", spendNum: 600, leads: 15, cpc: "$0.90", cpl: "$40", avgScore: 74, closedDeals: 2, revenue: "$2,200", revenueNum: 2200, trueRoas: "3.7x", trueRoasNum: 3.7, metaRoasNum: 4.8, quality: "HIGH" },
  { name: "Lookalike — Buyers", status: "Active", spend: "$900", spendNum: 900, leads: 50, cpc: "$0.60", cpl: "$18", avgScore: 42, closedDeals: 1, revenue: "$1,000", revenueNum: 1000, trueRoas: "1.1x", trueRoasNum: 1.1, metaRoasNum: 3.2, quality: "LOW" },
  { name: "Cold — Interest", status: "Paused", spend: "$500", spendNum: 500, leads: 35, cpc: "$0.45", cpl: "$14", avgScore: 31, closedDeals: 0, revenue: "$0", revenueNum: 0, trueRoas: "0x", trueRoasNum: 0, metaRoasNum: 2.4, quality: "LOW" },
];

export const DUMMY_METRICS = {
  totalSpend: 4200,
  trueRevenue: 12800,
  trueRoas: 3.05,
  costPerDeal: 280,
};

export const DUMMY_PIPELINE = [
  { stage: "Ad Clicks", count: 5240 },
  { stage: "Leads Generated", count: 142 },
  { stage: "Scored HOT", count: 35 },
  { stage: "Called", count: 28 },
  { stage: "Showed Up", count: 18 },
  { stage: "Closed Won", count: 14 },
];

export const DUMMY_SCORE_DISTRIBUTION = [
  { name: "Hot (75-100)", value: 23, color: "#10B981" },
  { name: "Warm (50-74)", value: 34, color: "#F59E0B" },
  { name: "Cold (25-49)", value: 28, color: "#6B7280" },
  { name: "Junk (0-24)", value: 15, color: "#EF4444" },
];

export const DUMMY_FACTOR_IMPACT = [
  { factor: "Budget Score", won: 36, lost: 8, correlation: 0.89, impact: "Very High" },
  { factor: "Timeline Score", won: 22, lost: 5, correlation: 0.82, impact: "Very High" },
  { factor: "Service Score", won: 16, lost: 10, correlation: 0.61, impact: "Medium" },
  { factor: "Contact Score", won: 7, lost: 5, correlation: 0.24, impact: "Low" },
];

export const DUMMY_LEARNING_LOG = [
  { date: "Jan 15", desc: "Budget weight increased from 35% to 40% based on 47 closed deals" },
  { date: "Jan 08", desc: "Timeline factor now weighted higher after 12 high-timeline leads closed" },
  { date: "Dec 30", desc: "Contact quality penalty adjusted based on junk lead patterns" },
];

export const DUMMY_WON_LOST_DISTRIBUTION = Array.from({ length: 11 }, (_, i) => {
  const score = i * 10;
  const won = Math.round(20 * Math.exp(-Math.pow((score - 80) / 18, 2)));
  const lost = Math.round(25 * Math.exp(-Math.pow((score - 25) / 18, 2)));
  return { score: `${score}`, won, lost };
});
