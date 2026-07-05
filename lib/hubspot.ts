/**
 * HubSpot OAuth Configuration
 * 
 * Centralizes all HubSpot OAuth constants and helper functions.
 * Scopes are kept minimal – request only what you need.
 */

export const HUBSPOT_CONFIG = {
  clientId: process.env.HUBSPOT_CLIENT_ID!,
  clientSecret: process.env.HUBSPOT_CLIENT_SECRET!,
  redirectUri: process.env.NEXT_PUBLIC_APP_URL
    ? `${process.env.NEXT_PUBLIC_APP_URL}/api/hubspot/callback`
    : "http://localhost:3000/api/hubspot/callback",

  /**
   * OAuth scopes needed for CRM lead sync & deal tracking.
   * See https://developers.hubspot.com/docs/api/working-with-oauth
   */
  scopes: [
    "crm.objects.contacts.read",
    "crm.objects.contacts.write",
    "crm.objects.deals.read",
    "crm.objects.deals.write",
    "oauth",
  ],

  authUrl: "https://app.hubspot.com/oauth/authorize",
  tokenUrl: "https://api.hubapi.com/oauth/v1/token",
  tokenInfoUrl: "https://api.hubapi.com/oauth/v1/access-tokens",
} as const;

/**
 * Build the HubSpot authorization URL with required params.
 * The `state` param is used for CSRF protection.
 */
export function buildHubSpotAuthUrl(state: string): string {
  const params = new URLSearchParams({
    client_id: HUBSPOT_CONFIG.clientId,
    redirect_uri: HUBSPOT_CONFIG.redirectUri,
    scope: HUBSPOT_CONFIG.scopes.join(" "),
    state,
  });

  return `${HUBSPOT_CONFIG.authUrl}?${params.toString()}`;
}

/**
 * Exchange an authorization code for access + refresh tokens.
 */
export async function exchangeHubSpotCode(code: string) {
  const res = await fetch(HUBSPOT_CONFIG.tokenUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      client_id: HUBSPOT_CONFIG.clientId,
      client_secret: HUBSPOT_CONFIG.clientSecret,
      redirect_uri: HUBSPOT_CONFIG.redirectUri,
      code,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`HubSpot token exchange failed: ${res.status} - ${body}`);
  }

  return res.json() as Promise<{
    access_token: string;
    refresh_token: string;
    expires_in: number; // seconds
  }>;
}

/**
 * Refresh an expired access token using a refresh token.
 */
export async function refreshHubSpotToken(refreshToken: string) {
  const res = await fetch(HUBSPOT_CONFIG.tokenUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      client_id: HUBSPOT_CONFIG.clientId,
      client_secret: HUBSPOT_CONFIG.clientSecret,
      refresh_token: refreshToken,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`HubSpot token refresh failed: ${res.status} - ${body}`);
  }

  return res.json() as Promise<{
    access_token: string;
    refresh_token: string;
    expires_in: number;
  }>;
}

/**
 * Fetch the HubSpot access token info (portal ID, user email, etc.)
 */
export async function getHubSpotTokenInfo(accessToken: string) {
  const res = await fetch(`${HUBSPOT_CONFIG.tokenInfoUrl}/${accessToken}`);

  if (!res.ok) {
    throw new Error(`Failed to fetch HubSpot token info: ${res.status}`);
  }

  return res.json() as Promise<{
    hub_id: number;
    user: string;
    user_id: number;
    hub_domain: string;
    scopes: string[];
    token_type: string;
    expires_in: number;
  }>;
}
