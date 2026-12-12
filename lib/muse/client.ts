// Stateless BYOK (bring-your-own-key) client — no server-side key exists.
// The key arrives per-request in the x-meta-key header, is validated (SSRF
// guard on the base URL), forwarded to the Meta gateway, and is never
// stored or logged. Judging mode (host-supplied META_API_KEY) was removed
// after the judging period.
import { MuseGatewayError, PublicError } from '@/lib/errors';
import { assertPublicHost } from '@/lib/ssrf-guard';

export { MuseGatewayError }; // re-export — routes/libs keep importing it from here

export interface MuseCallOpts {
  key: string;
  baseUrl: string; // e.g. https://your-meta-gateway.example (with or without trailing /v1)
  path: string;    // e.g. /v1/chat/completions
  body: unknown;
  timeoutMs?: number;
}

// Strip trailing slashes AND a trailing /v1 so users can paste either
// https://host or https://host/v1 — paths below always add /v1/...
export function normalizeBase(baseUrl: string) {
  return baseUrl.replace(/\/+$/, '').replace(/\/v1$/, '');
}

export async function callMuse<T = any>(opts: MuseCallOpts): Promise<T> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), opts.timeoutMs ?? 60000);
  try {
    const base = normalizeBase(opts.baseUrl);
    const res = await fetch(`${base}${opts.path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${opts.key}`,
      },
      body: JSON.stringify(opts.body),
      signal: ctrl.signal,
    });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new MuseGatewayError(res.status, `Meta gateway ${res.status}: ${text.slice(0, 500)}`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(t);
  }
}

// GET helper (e.g. GET /v1/models, GET /v1/models/{id}) for discovery checks.
export async function callMuseGet<T = any>(opts: { key: string; baseUrl: string; path: string; timeoutMs?: number }): Promise<T> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), opts.timeoutMs ?? 20000);
  try {
    const base = normalizeBase(opts.baseUrl);
    const res = await fetch(`${base}${opts.path}`, {
      headers: { Authorization: `Bearer ${opts.key}` },
      signal: ctrl.signal,
    });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new MuseGatewayError(res.status, `Meta gateway ${res.status}: ${text.slice(0, 500)}`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(t);
  }
}

// Retired judging placeholder. No server key exists anymore, but a stale
// browser tab from the judging period may still send it — give a clear
// message instead of a confusing gateway auth error.
const RETIRED_JUDGING_PLACEHOLDER = '__SERVER__';

// Server-side validation for the user-supplied gateway base URL (closes the
// forward-proxy hole where anyone could make this server POST anywhere with
// any Bearer header): must parse, must be https (a key must never travel over
// plaintext http), standard port only, and the host must pass the same SSRF
// guard the scraper uses (no loopback/private/link-local/metadata IPs, with a
// DNS re-resolution margin against rebinding).
async function assertGatewayUrl(raw: string): Promise<string> {
  let u: URL;
  try { u = new URL(normalizeBase(raw)); } catch { throw new PublicError('Gateway address must be a valid https:// URL.'); }
  if (u.protocol !== 'https:') throw new PublicError('Gateway address must use https:// — plain http would send your key unencrypted.');
  if (u.port && u.port !== '443') throw new PublicError('Gateway address must use the standard https port (443).');
  try { await assertPublicHost(u); } catch { throw new PublicError('That gateway address could not be resolved or points to a private/internal network, so it cannot be used.'); }
  return u.toString();
}

export async function byokHeaders(req: Request): Promise<{ key: string; baseUrl: string }> {
  const headerKey = (req.headers.get('x-meta-key') ?? '').trim();
  const headerBase = (req.headers.get('x-meta-base-url') ?? '').trim();
  const baseUrl = headerBase || process.env.META_GATEWAY_URL || 'https://api.meta.ai/v1';

  if (!headerKey) {
    throw new PublicError('Missing API key. Add your Meta key first — it is sent with this request only.');
  }
  if (headerKey === RETIRED_JUDGING_PLACEHOLDER) {
    throw new PublicError('Judging mode has ended — add your own Meta key on the Key step to continue.');
  }

  // Validated before any fetch: BYOK users pick their own gateway host, so
  // the base URL must pass the SSRF guard first.
  return { key: headerKey, baseUrl: await assertGatewayUrl(baseUrl) };
}
