import { Zap, ArrowRight, Check, X } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import GoogleLoginButton from "@/components/auth/GoogleLoginButton";
import { redirect } from "next/navigation";

export default async function LandingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    redirect('/dashboard');
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* subtle grid bg */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-30 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #4F6EF7 0%, transparent 60%)" }}
      />

      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-brand/15 grid place-items-center">
            <Zap size={16} className="text-brand" fill="currentColor" />
          </div>
          <span className="text-xl font-bold text-brand">LeadIQ</span>
        </div>
        <Link href="/dashboard" className="text-sm text-text-secondary hover:text-foreground">Sign in</Link>
      </nav>

      <main className="relative z-10 max-w-5xl mx-auto px-6 pt-16 pb-24 text-center">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand/10 border border-brand/30 text-xs font-medium text-brand mb-6">
          Meta Ads × GoHighLevel
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] mb-6">
          Stop optimizing for <span className="text-text-secondary">cheap leads.</span><br />
          Start optimizing for <span className="text-brand">revenue.</span>
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-10">
          LeadIQ connects your Meta Ads spend directly to GHL closed deals — so you know exactly which campaigns make money, not just generate leads.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-brand hover:bg-brand-light text-white font-medium text-sm transition-colors"
          >
            Get Started Free <ArrowRight size={14} />
          </Link>
          <Link href="/dashboard" className="inline-flex items-center h-11 px-6 rounded-lg border border-border hover:border-border-hover text-sm font-medium">
            View Demo
          </Link>
        </div>
        <p className="text-xs text-text-tertiary">No credit card required · Setup in 5 minutes</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20 max-w-3xl mx-auto">
          {[
            { n: "31%", t: "avg reduction in wasted ad spend" },
            { n: "2.4x", t: "improvement in deal visibility" },
            { n: "50+", t: "agencies trust LeadIQ" },
          ].map((s) => (
            <div key={s.n}>
              <div className="text-3xl font-bold text-brand">{s.n}</div>
              <div className="text-xs text-text-secondary mt-1">{s.t}</div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mt-20 text-left">
          <div className="rounded-xl border border-danger/20 bg-danger/5 p-6">
            <div className="flex items-center gap-2 mb-3">
              <X size={16} className="text-danger" />
              <span className="text-sm font-semibold">What you see today</span>
            </div>
            <p className="text-sm text-text-secondary">Meta says "leads at $14 each!" GHL says "closed $7k this month." Neither connects the dots.</p>
          </div>
          <div className="rounded-xl border border-success/20 bg-success/5 p-6">
            <div className="flex items-center gap-2 mb-3">
              <Check size={16} className="text-success" />
              <span className="text-sm font-semibold">What LeadIQ shows you</span>
            </div>
            <p className="text-sm text-text-secondary">"Summer Broad" returned 5.0x. "Cold Interest" returned 0x. Scale the winners. Kill the losers.</p>
          </div>
        </div>

        <div className="mt-20 max-w-md mx-auto rounded-2xl border border-border bg-card p-8 text-left">
          <h2 className="text-xl font-semibold mb-1">Sign in to LeadIQ</h2>
          <p className="text-sm text-text-secondary mb-6">Welcome back.</p>
          <div className="space-y-3">
            <GoogleLoginButton />
          </div>
        </div>
      </main>
    </div>
  );
}
