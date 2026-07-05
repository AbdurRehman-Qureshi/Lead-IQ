import { Sidebar } from "@/components/leadiq/Sidebar";
import { Topbar } from "@/components/leadiq/Topbar";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Topbar
        avatarUrl={user?.user_metadata?.avatar_url ?? null}
        email={user?.email ?? ""}
        fullName={user?.user_metadata?.full_name ?? null}
      />
      <div className="flex flex-1" style={{ marginTop: "var(--topbar-h, 3.5rem)" }}>
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
