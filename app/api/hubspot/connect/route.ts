/**
 * POST /api/hubspot/connect
 *
 * Saves a HubSpot Private App access token.
 * - Validates the token by calling HubSpot's account info API
 * - Upserts the Integration record in Prisma
 *
 * Body: { accessToken: string }
 */
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

const HUBSPOT_ACCOUNT_INFO_URL = "https://api.hubapi.com/account-info/v3/details";

export async function POST(request: NextRequest) {
  // 1. Auth check
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // 2. Parse body
  const body = await request.json().catch(() => null);
  const accessToken = body?.accessToken?.trim();

  if (!accessToken) {
    return NextResponse.json({ error: "Access token is required" }, { status: 400 });
  }

  // 3. Get workspace
  const workspace = await prisma.workspace.findFirst({
    where: { userId: user.id },
  });

  if (!workspace) {
    return NextResponse.json({ error: "No workspace found" }, { status: 400 });
  }

  // 4. Validate token by calling HubSpot Account Info API
  try {
    const hsRes = await fetch(HUBSPOT_ACCOUNT_INFO_URL, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!hsRes.ok) {
      const errBody = await hsRes.text();
      console.error("HubSpot token validation failed:", hsRes.status, errBody);
      return NextResponse.json(
        { error: "Invalid access token. Please check your HubSpot Private App token." },
        { status: 422 }
      );
    }

    const accountInfo = await hsRes.json();
    const portalId = String(accountInfo.portalId ?? accountInfo.hub_id ?? "");

    // 5. Upsert integration
    await prisma.integration.upsert({
      where: {
        workspaceId_provider: {
          workspaceId: workspace.id,
          provider: "HUBSPOT",
        },
      },
      create: {
        workspaceId: workspace.id,
        provider: "HUBSPOT",
        accessToken,
        portalId,
        metadata: {
          type: "private_app",
          companyName: accountInfo.companyName ?? null,
          companyCurrency: accountInfo.companyCurrency ?? null,
          timeZone: accountInfo.timeZone ?? null,
        },
      },
      update: {
        accessToken,
        portalId,
        refreshToken: null,
        tokenExpiresAt: null,
        metadata: {
          type: "private_app",
          companyName: accountInfo.companyName ?? null,
          companyCurrency: accountInfo.companyCurrency ?? null,
          timeZone: accountInfo.timeZone ?? null,
        },
      },
    });

    return NextResponse.json({
      success: true,
      portalId,
      companyName: accountInfo.companyName ?? null,
    });
  } catch (err) {
    console.error("HubSpot connect error:", err);
    return NextResponse.json(
      { error: "Failed to connect to HubSpot. Please try again." },
      { status: 500 }
    );
  }
}
