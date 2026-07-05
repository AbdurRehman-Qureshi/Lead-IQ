import { redirect } from "next/navigation";
import { PageHeader, Card } from "@/components/leadiq/primitives";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { ProfileForm, WorkspaceForm, NotificationsForm } from "./forms";

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  // Fetch full user and workspace from Prisma
  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    include: { workspaces: true }
  });

  if (!dbUser) {
    // If somehow missing in Prisma, fallback
    return <div>User not found in database. Please log in again.</div>;
  }

  const defaultWorkspace = dbUser.workspaces[0];
  const prefs = (dbUser.notifications as Record<string, boolean>) || { newHotLead: true, dailySummary: true, weeklyInsights: false };

  return (
    <div>
      <PageHeader crumb="Settings" title="Settings" subtitle="Manage your workspace, billing, and notifications." />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        
        <ProfileForm defaultName={dbUser.fullName || ""} email={dbUser.email} />

        {defaultWorkspace && (
          <WorkspaceForm defaultName={defaultWorkspace.name} defaultTimezone={defaultWorkspace.timezone} />
        )}

        <NotificationsForm defaultPrefs={prefs} />

        <Card title="Plan & Billing">
          <div className="text-xs uppercase tracking-wider text-text-secondary mb-1">Current plan</div>
          <div className="text-2xl font-bold text-brand">Pro</div>
          <div className="text-sm text-text-secondary mt-1">$199/month · renews Feb 14</div>
          <button className="mt-4 h-10 px-4 rounded-lg border border-border hover:border-border-hover text-sm font-medium">Manage subscription</button>
        </Card>

      </div>
    </div>
  );
}
