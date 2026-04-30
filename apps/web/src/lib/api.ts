// Thin client wrapper around the write API.
//
// VITE_API_URL is injected at build time. The fallback is the deployed
// Railway URL so a local dev build still works end-to-end against
// production data.

const API_URL =
  import.meta.env.VITE_API_URL ??
  "https://url-shortenerwrite-production.up.railway.app";

export type ShortenResponse = {
  code: string;
  short_url: string;
  long_url: string;
};

export type ShortenError = { error: string };

/**
 * Send a long URL to the API and return the generated short URL.
 * Throws on network errors or non-2xx responses.
 */
export async function shortenUrl(longUrl: string): Promise<ShortenResponse> {
  const res = await fetch(`${API_URL}/shorten`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url: longUrl }),
  });

  // Try to parse JSON either way — error responses also carry JSON bodies.
  const body = (await res.json().catch(() => null)) as
    | ShortenResponse
    | ShortenError
    | null;

  if (!res.ok) {
    const message =
      (body && "error" in body && body.error) ||
      `Request failed with status ${res.status}`;
    throw new Error(message);
  }
  return body as ShortenResponse;
}

/**
 * Probe the API's health endpoint. Used by the live-status indicator.
 * Returns true on 200, false otherwise (including network errors).
 */
export async function pingApi(): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/health`, { method: "GET" });
    return res.ok;
  } catch {
    return false;
  }
}

export const apiBaseUrl = API_URL;
