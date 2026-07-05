"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { LogOut, Settings, User } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface ProfileDropdownProps {
  avatarUrl: string | null;
  email: string;
  fullName: string | null;
}

export default function ProfileDropdown({ avatarUrl, email, fullName }: ProfileDropdownProps) {
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const supabase = createClient();

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Close on Escape
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  const handleSignOut = async () => {
    setSigningOut(true);
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  const initials = fullName
    ? fullName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
    : email[0].toUpperCase();

  return (
    <div ref={ref} className="relative">
      {/* Avatar trigger */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="h-8 w-8 rounded-full overflow-hidden ring-2 ring-transparent hover:ring-brand/40 transition-all duration-200 focus:outline-none focus:ring-brand/60 cursor-pointer"
        aria-label="Profile menu"
      >
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={fullName ?? email}
            width={32}
            height={32}
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="h-full w-full bg-brand grid place-items-center text-[13px] font-medium text-white">
            {initials}
          </div>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="absolute right-0 top-[calc(100%+8px)] w-64 rounded-xl border border-border bg-card shadow-xl shadow-black/30 overflow-hidden animate-fade-up z-[100]"
          role="menu"
        >
          {/* User info header */}
          <div className="px-4 py-3 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full overflow-hidden shrink-0">
                {avatarUrl ? (
                  <Image
                    src={avatarUrl}
                    alt={fullName ?? email}
                    width={40}
                    height={40}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="h-full w-full bg-brand grid place-items-center text-sm font-medium text-white">
                    {initials}
                  </div>
                )}
              </div>
              <div className="min-w-0">
                {fullName && (
                  <div className="text-sm font-medium text-foreground truncate">{fullName}</div>
                )}
                <div className="text-xs text-text-secondary truncate">{email}</div>
              </div>
            </div>
          </div>

          {/* Menu items */}
          <div className="py-1.5">
            <Link
              href="/dashboard/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-[13px] text-text-secondary hover:bg-surface-2 hover:text-foreground transition-colors"
              role="menuitem"
            >
              <Settings size={15} />
              Settings
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-[13px] text-text-secondary hover:bg-surface-2 hover:text-foreground transition-colors"
              role="menuitem"
            >
              <User size={15} />
              My Account
            </Link>
          </div>

          {/* Sign out */}
          <div className="border-t border-border py-1.5">
            <button
              onClick={handleSignOut}
              disabled={signingOut}
              className="flex items-center gap-3 w-full px-4 py-2.5 text-[13px] text-danger hover:bg-danger/10 transition-colors disabled:opacity-50"
              role="menuitem"
            >
              <LogOut size={15} />
              {signingOut ? "Signing out…" : "Sign out"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
