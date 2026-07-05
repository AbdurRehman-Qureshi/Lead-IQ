"use client";
import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  ChevronDown,
  Loader2,
  CheckCircle2,
  ArrowRight,
  Unplug,
  AlertCircle,
} from "lucide-react";
import { PageHeader, Card } from "@/components/leadiq/primitives";

type CrmChoice = "GHL" | "HUBSPOT" | null;

/* ─── Meta Ads Card ─── */
interface MetaStatus {
  connected: boolean;
  adAccountId?: string;
  accountName?: string;
  businessName?: string;
  currency?: string;
  accountStatus?: string;
  connectedAt?: string;
}

function MetaAdsCard() {
  const [status, setStatus] = useState<MetaStatus | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(true);
  const [saving, setSaving] = useState(false);
  const [disconnecting, setDisconnecting] = useState(false);
  const [accessToken, setAccessToken] = useState("");
  const [adAccountId, setAdAccountId] = useState("");
  const [error, setError] = useState<string | null>(null);

  const fetchStatus = useCallback(async () => {
    try {
      const res = await fetch("/api/meta/status");
      const data = await res.json();
      setStatus(data);
    } catch {
      setStatus({ connected: false });
    } finally {
      setLoadingStatus(false);
    }
  }, []);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  const handleConnect = async () => {
    if (!accessToken.trim()) {
      setError("Please enter your access token.");
      return;
    }
    if (!adAccountId.trim()) {
      setError("Please enter your Ad Account ID.");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const res = await fetch("/api/meta/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          accessToken: accessToken.trim(),
          adAccountId: adAccountId.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to connect.");
        return;
      }

      setAccessToken("");
      setAdAccountId("");
      await fetchStatus();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDisconnect = async () => {
    if (!confirm("Are you sure you want to disconnect Meta Ads?")) return;
    setDisconnecting(true);
    try {
      await fetch("/api/meta/status", { method: "DELETE" });
      setStatus({ connected: false });
    } catch {
      alert("Failed to disconnect. Please try again.");
    } finally {
      setDisconnecting(false);
    }
  };

  const isConnected = status?.connected ?? false;

  return (
    <div className="relative rounded-xl bg-card border border-border p-6">
      {isConnected && (
        <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success/10 text-success border border-success/30 text-[10px] font-semibold">
          <CheckCircle2 size={11} /> Connected
        </span>
      )}

      <div className="flex items-center gap-3 mb-1">
        <div className="h-9 w-9 rounded-lg bg-[#1877F2]/20 text-[#1877F2] grid place-items-center font-bold">
          f
        </div>
        <h3 className="text-lg font-semibold">Connect Meta Ads</h3>
      </div>
      <div className="flex items-center gap-2 mb-5">
        <span className={`h-2 w-2 rounded-full ${isConnected ? "bg-success" : "bg-neutral"}`} />
        <span className="text-xs text-text-secondary">
          {loadingStatus ? "Checking..." : isConnected ? "Connected" : "Not connected"}
        </span>
      </div>

      {loadingStatus ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 size={20} className="animate-spin text-text-secondary" />
        </div>
      ) : isConnected ? (
        <>
          <div className="space-y-2 text-xs text-text-secondary">
            {status?.adAccountId && (
              <div className="flex justify-between">
                <span>Account ID</span>
                <span className="font-mono text-foreground">{status.adAccountId}</span>
              </div>
            )}
            {status?.accountName && (
              <div className="flex justify-between">
                <span>Account</span>
                <span className="text-foreground">{status.accountName}</span>
              </div>
            )}
            {status?.businessName && (
              <div className="flex justify-between">
                <span>Business</span>
                <span className="text-foreground">{status.businessName}</span>
              </div>
            )}
            {status?.currency && (
              <div className="flex justify-between">
                <span>Currency</span>
                <span className="text-foreground">{status.currency}</span>
              </div>
            )}
            {status?.accountStatus && (
              <div className="flex justify-between">
                <span>Status</span>
                <span className={`font-medium ${status.accountStatus === "ACTIVE" ? "text-success" : "text-warning"}`}>
                  {status.accountStatus}
                </span>
              </div>
            )}
            {status?.connectedAt && (
              <div className="flex justify-between">
                <span>Connected</span>
                <span className="text-foreground">
                  {new Date(status.connectedAt).toLocaleDateString()}
                </span>
              </div>
            )}
          </div>

          <button
            onClick={handleDisconnect}
            disabled={disconnecting}
            className="mt-5 w-full h-10 rounded-lg border border-error/30 text-error hover:bg-error/10 text-sm font-medium inline-flex items-center justify-center gap-2 disabled:opacity-60 transition-colors"
          >
            {disconnecting ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Unplug size={14} />
            )}
            Disconnect Meta Ads
          </button>
        </>
      ) : (
        <>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-text-secondary block mb-1.5">Access Token</label>
              <input
                type="password"
                value={accessToken}
                onChange={(e) => { setAccessToken(e.target.value); setError(null); }}
                className="w-full h-10 px-3 rounded-lg bg-surface-2 border border-border focus:border-brand outline-none text-sm"
                placeholder="Enter your access token"
              />
            </div>
            <div>
              <label className="text-xs text-text-secondary block mb-1.5">Ad Account ID</label>
              <input
                type="text"
                value={adAccountId}
                onChange={(e) => { setAdAccountId(e.target.value); setError(null); }}
                className="w-full h-10 px-3 rounded-lg bg-surface-2 border border-border focus:border-brand outline-none text-sm"
                placeholder="e.g. act_123456789 or 123456789"
              />
            </div>
          </div>

          {error && (
            <div className="mt-3 px-3 py-2 rounded-lg bg-error/10 border border-error/30 text-error text-sm flex items-start gap-2">
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          <button
            onClick={handleConnect}
            disabled={saving}
            className="mt-5 w-full h-10 rounded-lg bg-[#1877F2] hover:bg-[#1a6dd8] text-white text-sm font-medium inline-flex items-center justify-center gap-2 disabled:opacity-60 transition-colors"
          >
            {saving ? (
              <>
                <Loader2 size={14} className="animate-spin" /> Validating...
              </>
            ) : (
              "Connect Meta Ads"
            )}
          </button>

          <p className="mt-3 text-[11px] text-text-tertiary leading-relaxed">
            Go to business.facebook.com → System Users, create a system user with Ads Management
            permission, generate a token, then paste it above with your Ad Account ID.
          </p>
        </>
      )}
    </div>
  );
}

/* ─── GoHighLevel Card (placeholder – API key based) ─── */
function GhlCard() {
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState(false);
  const fields = ["API Key", "Location ID", "HOT Workflow ID", "WARM Workflow ID", "COLD Workflow ID", "JUNK Workflow ID"];

  const test = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setOk(true); }, 1500);
  };

  return (
    <div className="relative rounded-xl bg-card border border-border p-6">
      {ok && (
        <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success/10 text-success border border-success/30 text-[10px] font-semibold">
          <CheckCircle2 size={11} /> Connected
        </span>
      )}
      <div className="flex items-center gap-3 mb-1">
        <div className="h-9 w-9 rounded-lg bg-[#FF6B35]/20 text-[#FF6B35] grid place-items-center font-bold">G</div>
        <h3 className="text-lg font-semibold">Connect GoHighLevel</h3>
      </div>
      <div className="flex items-center gap-2 mb-5">
        <span className={`h-2 w-2 rounded-full ${ok ? "bg-success" : "bg-neutral"}`} />
        <span className="text-xs text-text-secondary">{ok ? "Connected" : "Not connected"}</span>
      </div>

      <div className="space-y-3">
        {fields.map((f) => (
          <div key={f}>
            <label className="text-xs text-text-secondary block mb-1.5">{f}</label>
            <input
              type={f.toLowerCase().includes("key") ? "password" : "text"}
              className="w-full h-10 px-3 rounded-lg bg-surface-2 border border-border focus:border-brand outline-none text-sm"
              placeholder={`Enter your ${f.toLowerCase()}`}
            />
          </div>
        ))}
      </div>

      <button
        onClick={test}
        disabled={loading}
        className="mt-5 w-full h-10 rounded-lg bg-[#FF6B35] hover:bg-[#e55a2b] text-white text-sm font-medium inline-flex items-center justify-center gap-2 disabled:opacity-60 transition-colors"
      >
        {loading ? (
          <><Loader2 size={14} className="animate-spin" /> Testing...</>
        ) : (
          "Test Connection"
        )}
      </button>
    </div>
  );
}

/* ─── HubSpot Private App Card ─── */
interface HubSpotStatus {
  connected: boolean;
  portalId?: string;
  companyName?: string;
  connectedAt?: string;
  lastUpdated?: string;
}

function HubSpotPrivateAppCard() {
  const [status, setStatus] = useState<HubSpotStatus | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(true);
  const [saving, setSaving] = useState(false);
  const [disconnecting, setDisconnecting] = useState(false);
  const [token, setToken] = useState("");
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();

  const fetchStatus = useCallback(async () => {
    try {
      const res = await fetch("/api/hubspot/status");
      const data = await res.json();
      setStatus(data);
    } catch {
      setStatus({ connected: false });
    } finally {
      setLoadingStatus(false);
    }
  }, []);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  const handleConnect = async () => {
    if (!token.trim()) {
      setError("Please enter your Private App access token.");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const res = await fetch("/api/hubspot/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken: token.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to connect.");
        return;
      }

      // Refresh status
      setToken("");
      await fetchStatus();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDisconnect = async () => {
    if (!confirm("Are you sure you want to disconnect HubSpot?")) return;
    setDisconnecting(true);
    try {
      await fetch("/api/hubspot/status", { method: "DELETE" });
      setStatus({ connected: false });
    } catch {
      alert("Failed to disconnect. Please try again.");
    } finally {
      setDisconnecting(false);
    }
  };

  const isConnected = status?.connected ?? false;
  const hubspotParam = searchParams.get("hubspot");

  return (
    <div className="relative rounded-xl bg-card border border-border p-6">
      {/* Connection badge */}
      {isConnected && (
        <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-success/10 text-success border border-success/30 text-[10px] font-semibold">
          <CheckCircle2 size={11} /> Connected
        </span>
      )}

      {/* Header */}
      <div className="flex items-center gap-3 mb-1">
        <div className="h-9 w-9 rounded-lg bg-[#FF7A59]/20 text-[#FF7A59] grid place-items-center font-bold">
          H
        </div>
        <h3 className="text-lg font-semibold">Connect HubSpot</h3>
      </div>
      <div className="flex items-center gap-2 mb-5">
        <span className={`h-2 w-2 rounded-full ${isConnected ? "bg-success" : "bg-neutral"}`} />
        <span className="text-xs text-text-secondary">
          {loadingStatus
            ? "Checking..."
            : isConnected
              ? "Connected via Private App"
              : "Not connected"}
        </span>
      </div>

      {/* Callback banners */}
      {hubspotParam === "connected" && (
        <div className="mb-4 px-3 py-2 rounded-lg bg-success/10 border border-success/30 text-success text-sm">
          ✓ HubSpot connected successfully!
        </div>
      )}

      {loadingStatus ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 size={20} className="animate-spin text-text-secondary" />
        </div>
      ) : isConnected ? (
        <>
          {/* Connected info */}
          <div className="space-y-2 text-xs text-text-secondary">
            {status?.portalId && (
              <div className="flex justify-between">
                <span>Portal ID</span>
                <span className="font-mono text-foreground">{status.portalId}</span>
              </div>
            )}
            {status?.companyName && (
              <div className="flex justify-between">
                <span>Company</span>
                <span className="text-foreground">{status.companyName}</span>
              </div>
            )}
            {status?.connectedAt && (
              <div className="flex justify-between">
                <span>Connected</span>
                <span className="text-foreground">
                  {new Date(status.connectedAt).toLocaleDateString()}
                </span>
              </div>
            )}
          </div>

          {/* Disconnect */}
          <button
            onClick={handleDisconnect}
            disabled={disconnecting}
            className="mt-5 w-full h-10 rounded-lg border border-error/30 text-error hover:bg-error/10 text-sm font-medium inline-flex items-center justify-center gap-2 disabled:opacity-60 transition-colors"
          >
            {disconnecting ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Unplug size={14} />
            )}
            Disconnect HubSpot
          </button>
        </>
      ) : (
        <>
          {/* Token input */}
          <div className="space-y-3">
            <div>
              <label className="text-xs text-text-secondary block mb-1.5">
                Private App Access Token
              </label>
              <input
                type="password"
                value={token}
                onChange={(e) => {
                  setToken(e.target.value);
                  setError(null);
                }}
                className="w-full h-10 px-3 rounded-lg bg-surface-2 border border-border focus:border-brand outline-none text-sm"
                placeholder="pat-na1-xxxxxxxx-xxxx-xxxx..."
              />
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="mt-3 px-3 py-2 rounded-lg bg-error/10 border border-error/30 text-error text-sm flex items-start gap-2">
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          <button
            onClick={handleConnect}
            disabled={saving}
            className="mt-5 w-full h-10 rounded-lg bg-[#FF7A59] hover:bg-[#ff8f73] text-white text-sm font-medium inline-flex items-center justify-center gap-2 disabled:opacity-60 transition-colors"
          >
            {saving ? (
              <>
                <Loader2 size={14} className="animate-spin" /> Validating...
              </>
            ) : (
              "Connect HubSpot"
            )}
          </button>

          <p className="mt-3 text-[11px] text-text-tertiary leading-relaxed">
            Create a Private App in HubSpot Settings → Integrations → Private Apps.
            Grant it CRM contact and deal read/write scopes, then paste the token above.
          </p>
        </>
      )}
    </div>
  );
}

/* ─── CRM Picker ─── */
function CrmPicker({
  selected,
  onSelect,
}: {
  selected: CrmChoice;
  onSelect: (c: CrmChoice) => void;
}) {
  const options: {
    id: CrmChoice;
    name: string;
    desc: string;
    color: string;
    bg: string;
    letter: string;
  }[] = [
    {
      id: "GHL",
      name: "GoHighLevel",
      desc: "Connect your GHL sub-account to sync pipeline data and trigger workflows.",
      color: "#FF6B35",
      bg: "bg-[#FF6B35]/20",
      letter: "G",
    },
    {
      id: "HUBSPOT",
      name: "HubSpot",
      desc: "Connect your HubSpot CRM to sync contacts, deals, and revenue data.",
      color: "#FF7A59",
      bg: "bg-[#FF7A59]/20",
      letter: "H",
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {options.map((o) => {
        const active = selected === o.id;
        return (
          <button
            key={o.id}
            onClick={() => onSelect(active ? null : o.id)}
            className={`relative rounded-xl border p-6 text-left transition-all duration-200 ${
              active
                ? "border-brand bg-brand/5 ring-1 ring-brand/30"
                : "border-border bg-card hover:border-border-hover hover:bg-surface-2/50"
            }`}
          >
            {active && (
              <span className="absolute top-4 right-4 h-5 w-5 rounded-full bg-brand grid place-items-center">
                <CheckCircle2 size={12} className="text-white" />
              </span>
            )}
            <div className="flex items-center gap-3 mb-3">
              <div
                className={`h-10 w-10 rounded-lg ${o.bg} grid place-items-center font-bold text-lg`}
                style={{ color: o.color }}
              >
                {o.letter}
              </div>
              <div>
                <div className="font-semibold text-base">{o.name}</div>
                <div className="text-[10px] uppercase tracking-wider text-text-tertiary mt-0.5">
                  CRM Integration
                </div>
              </div>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">{o.desc}</p>
            {!active && (
              <div className="mt-4 flex items-center gap-1.5 text-xs text-brand font-medium">
                Select <ArrowRight size={12} />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default function Connect() {
  const [open, setOpen] = useState(false);
  const [crm, setCrm] = useState<CrmChoice>(null);

  return (
    <div>
      <PageHeader
        crumb="Connect Accounts"
        title="Connect your accounts"
        subtitle="Link your ad platform and CRM to start scoring leads and tracking real revenue."
      />

      {/* Step 1 – Ad Platform */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-7 w-7 rounded-full bg-brand grid place-items-center text-xs font-bold text-white">
            1
          </span>
          <h2 className="text-base font-semibold">Ad Platform</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <MetaAdsCard />
        </div>
      </div>

      {/* Step 2 – CRM */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-7 w-7 rounded-full bg-brand grid place-items-center text-xs font-bold text-white">
            2
          </span>
          <h2 className="text-base font-semibold">Choose your CRM</h2>
          <span className="text-xs text-text-tertiary">Pick one to continue</span>
        </div>
        <CrmPicker selected={crm} onSelect={setCrm} />
      </div>

      {/* Step 3 – CRM Credentials */}
      {crm && (
        <div className="mb-8 animate-fade-up">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-7 w-7 rounded-full bg-brand grid place-items-center text-xs font-bold text-white">
              3
            </span>
            <h2 className="text-base font-semibold">
              {crm === "GHL" ? "GoHighLevel" : "HubSpot"} Connection
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {crm === "GHL" ? (
              <GhlCard />
            ) : (
              <HubSpotPrivateAppCard />
            )}
          </div>
        </div>
      )}

      {/* Help Section */}
      <Card className="mt-2">
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between"
        >
          <span className="font-medium">How to connect your integrations</span>
          <ChevronDown
            size={16}
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
        {open && (
          <div className="mt-4 pt-4 border-t border-border space-y-4 text-sm text-text-secondary">
            <div>
              <div className="font-semibold text-foreground mb-1">Meta Ads</div>
              <ol className="list-decimal pl-5 space-y-1">
                <li>Go to business.facebook.com → System Users</li>
                <li>Create a system user with Ads Management permission</li>
                <li>Generate a token and paste it above</li>
              </ol>
            </div>
            <div>
              <div className="font-semibold text-foreground mb-1">GoHighLevel</div>
              <ol className="list-decimal pl-5 space-y-1">
                <li>Open your sub-account → Settings → Business Profile</li>
                <li>Copy the API key under Integrations</li>
                <li>Paste the Location ID from the same screen</li>
              </ol>
            </div>
            <div>
              <div className="font-semibold text-foreground mb-1">HubSpot</div>
              <ol className="list-decimal pl-5 space-y-1">
                <li>Go to HubSpot Settings → Integrations → Private Apps</li>
                <li>Create a new Private App</li>
                <li>Grant it CRM scopes: contacts (read/write) and deals (read/write)</li>
                <li>Copy the access token and paste it in the field above</li>
                <li>We&apos;ll validate the token and pull your Portal ID automatically</li>
              </ol>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
