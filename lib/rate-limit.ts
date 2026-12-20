// Small in-memory limiter to keep one visitor from running up the AI bill.
// Per server instance only; good enough for a small site.
const hits = new Map<string, number[]>();

export function allow(key: string, limit = 20, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}
