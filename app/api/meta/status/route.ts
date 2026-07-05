/**
 * GET  /api/meta/status — Returns current Meta Ads connection status
 * DELETE /api/meta/status — Disconnects Meta Ads integration
 */
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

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
        provider: "META",
      },
    },
    select: {
      accountId: true,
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
    adAccountId: integration.accountId,
    accountName: metadata?.accountName ?? null,
    businessName: metadata?.businessName ?? null,
    currency: metadata?.currency ?? null,
    timezone: metadata?.timezone ?? null,
    accountStatus: metadata?.accountStatus ?? null,
    connectedAt: integration.createdAt,
    lastUpdated: integration.updatedAt,
  });
}

export async function DELETE() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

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
      provider: "META",
    },
  });

  return NextResponse.json({ disconnected: true });
}
