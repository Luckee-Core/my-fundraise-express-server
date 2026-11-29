/**
 * Normalizes a URL for dedupe: lowercases the host, drops the hash and common tracking params,
 * and strips a trailing slash (except on the root path). Returns null for non-http(s) or invalid input.
 */
export const normalizeUrl = (raw: string, base?: string): string | null => {
  try {
    const url = new URL(raw.trim(), base);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    url.hash = '';
    url.hostname = url.hostname.toLowerCase();
    for (const key of [...url.searchParams.keys()]) {
      if (/^(utm_|gclid|fbclid|mc_|ref$)/i.test(key)) url.searchParams.delete(key);
    }
    if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
      url.pathname = url.pathname.replace(/\/+$/, '');
    }
    return url.toString();
  } catch {
    return null;
  }
};
