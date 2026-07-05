import { Search, Bell, Zap } from "lucide-react";
import Link from "next/link";
import ProfileDropdown from "@/components/auth/ProfileDropdown";

interface TopbarProps {
  avatarUrl?: string | null;
  email?: string;
  fullName?: string | null;
}

export function Topbar({ avatarUrl = null, email = "", fullName = null }: TopbarProps) {
  return (
    <header className="fixed top-0 inset-x-0 h-14 bg-background border-b border-border z-50 flex items-center px-4">
      <Link href="/dashboard" className="flex items-center gap-2">
        <div className="h-7 w-7 rounded-md bg-brand/15 grid place-items-center">
          <Zap size={14} className="text-brand" fill="currentColor" />
        </div>
        <span className="text-[20px] font-bold text-brand tracking-tight">LeadIQ</span>
      </Link>

      <div className="flex-1 flex justify-center">
        <div className="relative w-[360px] max-w-full">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" />
          <input
            placeholder="Search leads, campaigns..."
            className="w-full h-9 pl-9 pr-3 rounded-lg bg-surface-2 border border-border focus:border-brand focus:outline-none text-[13px] placeholder:text-text-tertiary"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-success" />
          <span className="text-xs text-text-secondary">Synced 2m ago</span>
        </div>
        <button className="relative h-8 w-8 grid place-items-center rounded-md hover:bg-surface-2">
          <Bell size={16} className="text-text-secondary" />
          <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-danger text-[9px] grid place-items-center text-white font-bold">3</span>
        </button>
        <ProfileDropdown
          avatarUrl={avatarUrl ?? null}
          email={email}
          fullName={fullName ?? null}
        />
      </div>
    </header>
  );
}
