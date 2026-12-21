/** Timed JSON fetches with a short sessionStorage cache for third-party field-tool APIs. */

export const API_TIMEOUT_MS = 8000;
export const API_CACHE_TTL_MS = 30 * 60 * 1000;
const CACHE_PREFIX = "wng-api:";

type CacheRow = { t: number; v: unknown };

export function withTimeout(signal?: AbortSignal, ms = API_TIMEOUT_MS): { signal: AbortSignal; done: () => void } {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  const onAbort = () => ctrl.abort();
  if (signal) {
    if (signal.aborted) ctrl.abort();
    else signal.addEventListener("abort", onAbort, { once: true });
  }
  return {
    signal: ctrl.signal,
    done() {
      clearTimeout(timer);
      signal?.removeEventListener("abort", onAbort);
    },
  };
}

const readCache = (url: string, ttlMs: number): unknown | undefined => {
  try {
    const raw = sessionStorage.getItem(CACHE_PREFIX + url);
    if (!raw) return undefined;
    const row = JSON.parse(raw) as CacheRow;
    if (!row || typeof row.t !== "number") return undefined;
    if (Date.now() - row.t > ttlMs) {
      sessionStorage.removeItem(CACHE_PREFIX + url);
      return undefined;
    }
    return row.v;
  } catch {
    return undefined;
  }
};

const writeCache = (url: string, value: unknown) => {
  try {
    sessionStorage.setItem(CACHE_PREFIX + url, JSON.stringify({ t: Date.now(), v: value } satisfies CacheRow));
  } catch {
    /* quota, private mode, or disabled storage */
  }
};

export async function fetchJson<T>(
  url: string,
  opts?: { signal?: AbortSignal; cache?: boolean; ttlMs?: number; timeoutMs?: number },
): Promise<T> {
  const cache = opts?.cache !== false;
  const ttlMs = opts?.ttlMs ?? API_CACHE_TTL_MS;
  if (cache && typeof sessionStorage !== "undefined") {
    const hit = readCache(url, ttlMs);
    if (hit !== undefined) return hit as T;
  }
  const timed = withTimeout(opts?.signal, opts?.timeoutMs ?? API_TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: timed.signal, headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error("Request failed");
    const data = await res.json() as T;
    if (cache && typeof sessionStorage !== "undefined") writeCache(url, data);
    return data;
  } finally {
    timed.done();
  }
}

export const isAbortError = (err: unknown) => (err as { name?: string } | null)?.name === "AbortError";
