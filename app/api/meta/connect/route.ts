/**
 * POST /api/meta/connect
 *
 * Saves a Meta Ads access token + ad account ID.
 * - Validates the token by calling the Graph API /me endpoint
 * - Validates the ad account by fetching its details
 * - Upserts the Integration record in Prisma
 *
 * Body: { accessToken: string, adAccountId: string }
 */
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

const GRAPH_API_VERSION = "v21.0";
const GRAPH_BASE = `https://graph.facebook.com/${GRAPH_API_VERSION}`;

export async function POST(request: NextRequest) {
  // 1. Auth check
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // 2. Parse body
  const body = await request.json().catch(() => null);
  const accessToken = body?.accessToken?.trim();
  let adAccountId = body?.adAccountId?.trim();

  if (!accessToken) {
    return NextResponse.json(
      { error: "Access token is required." },
      { status: 400 }
    );
  }
  if (!adAccountId) {
    return NextResponse.json(
      { error: "Ad Account ID is required." },
      { status: 400 }
    );
  }

  // Normalize: ensure the ID starts with "act_"
  if (!adAccountId.startsWith("act_")) {
    adAccountId = `act_${adAccountId}`;
  }

  // 3. Get workspace
  const workspace = await prisma.workspace.findFirst({
    where: { userId: user.id },
  });

  if (!workspace) {
    return NextResponse.json(
      { error: "No workspace found." },
      { status: 400 }
    );
  }

  try {
    // 4. Validate the access token via /me
    const meRes = await fetch(
      `${GRAPH_BASE}/me?fields=id,name&access_token=${accessToken}`
    );

    if (!meRes.ok) {
      const errBody = await meRes.json().catch(() => ({}));
      const fbMsg =
        (errBody as { error?: { message?: string } })?.error?.message ||
        "Invalid token";
      console.error("Meta token validation failed:", meRes.status, fbMsg);
      return NextResponse.json(
        {
          error: `Invalid access token: ${fbMsg}`,
        },
        { status: 422 }
      );
    }

    // 5. Validate the ad account
    const accountRes = await fetch(
      `${GRAPH_BASE}/${adAccountId}?fields=id,name,account_status,currency,business_name,timezone_name&access_token=${accessToken}`
    );

    if (!accountRes.ok) {
      const errBody = await accountRes.json().catch(() => ({}));
      const fbMsg =
        (errBody as { error?: { message?: string } })?.error?.message ||
        "Invalid ad account";
      console.error("Meta ad account validation failed:", accountRes.status, fbMsg);
      return NextResponse.json(
        {
          error: `Invalid Ad Account ID: ${fbMsg}`,
        },
        { status: 422 }
      );
    }

    const accountData = await accountRes.json();

    // account_status: 1 = ACTIVE, 2 = DISABLED, 3 = UNSETTLED, etc.
    const statusMap: Record<number, string> = {
      1: "ACTIVE",
      2: "DISABLED",
      3: "UNSETTLED",
      7: "PENDING_RISK_REVIEW",
      8: "PENDING_SETTLEMENT",
      9: "IN_GRACE_PERIOD",
      100: "PENDING_CLOSURE",
      101: "CLOSED",
      201: "ANY_ACTIVE",
      202: "ANY_CLOSED",
    };

    const accountStatus =
      statusMap[accountData.account_status] || `UNKNOWN (${accountData.account_status})`;

    // 6. Upsert integration
    await prisma.integration.upsert({
      where: {
        workspaceId_provider: {
          workspaceId: workspace.id,
          provider: "META",
        },
      },
      create: {
        workspaceId: workspace.id,
        provider: "META",
        accessToken,
        accountId: adAccountId,
        metadata: {
          accountName: accountData.name ?? null,
          businessName: accountData.business_name ?? null,
          currency: accountData.currency ?? null,
          timezone: accountData.timezone_name ?? null,
          accountStatus,
        },
      },
      update: {
        accessToken,
        accountId: adAccountId,
        refreshToken: null,
        tokenExpiresAt: null,
        metadata: {
          accountName: accountData.name ?? null,
          businessName: accountData.business_name ?? null,
          currency: accountData.currency ?? null,
          timezone: accountData.timezone_name ?? null,
          accountStatus,
        },
      },
    });

    return NextResponse.json({
      success: true,
      adAccountId,
      accountName: accountData.name ?? null,
      businessName: accountData.business_name ?? null,
      accountStatus,
    });
  } catch (err) {
    console.error("Meta connect error:", err);
    return NextResponse.json(
      { error: "Failed to connect to Meta Ads. Please try again." },
      { status: 500 }
    );
  }
}
