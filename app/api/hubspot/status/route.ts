/**
 * GET /api/hubspot/status
 *
 * Returns the current HubSpot connection status for the logged-in user's workspace.
 */
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    return NextResponse.json({ connected: false }, { status: 401 });
  }

  const workspace = await prisma.workspace.findFirst({
    where: { userId: user.id },
  });

  if (!workspace) {
    return NextResponse.json({ connected: false });
  }

  const integration = await prisma.integration.findUnique({
    where: {
      workspaceId_provider: {
        workspaceId: workspace.id,
        provider: "HUBSPOT",
      },
    },
    select: {
      portalId: true,
      metadata: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!integration) {
    return NextResponse.json({ connected: false });
  }

  const metadata = integration.metadata as Record<string, unknown> | null;

  return NextResponse.json({
    connected: true,
    portalId: integration.portalId,
    companyName: metadata?.companyName ?? null,
    connectedAt: integration.createdAt,
    lastUpdated: integration.updatedAt,
  });
}

/**
 * DELETE /api/hubspot/status
 *
 * Disconnects HubSpot by deleting the integration record.
 */
export async function DELETE() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const workspace = await prisma.workspace.findFirst({
    where: { userId: user.id },
  });

  if (!workspace) {
    return NextResponse.json({ error: "No workspace" }, { status: 400 });
  }

  await prisma.integration.deleteMany({
    where: {
      workspaceId: workspace.id,
      provider: "HUBSPOT",
    },
  });

  return NextResponse.json({ disconnected: true });
}
