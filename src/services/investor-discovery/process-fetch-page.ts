import { CRAWL } from './config';

export type FetchedPage = {
  finalUrl: string;
  status: number | null;
  /** Null when the response was not HTML/XML/text, too large, or the request failed. */
  body: string | null;
  error: string | null;
};

/**
 * GETs a URL with the discovery bot user agent, a timeout, and a size cap.
 * Never throws: network and HTTP failures come back in `error` so one bad page doesn't fail a site.
 */
export const processFetchPage = async (
  url: string,
  options: { timeoutMs?: number; accept?: string } = {},
): Promise<FetchedPage> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), options.timeoutMs ?? CRAWL.pageTimeoutMs);
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': CRAWL.userAgent,
        Accept: options.accept ?? 'text/html,application/xhtml+xml',
      },
      redirect: 'follow',
      signal: controller.signal,
    });
    const contentType = res.headers.get('content-type') ?? '';
    const length = Number(res.headers.get('content-length') ?? 0);
    if (!res.ok) {
      return { finalUrl: res.url || url, status: res.status, body: null, error: `HTTP ${res.status}` };
    }
    if (!/html|xml|text\/plain/i.test(contentType)) {
      return { finalUrl: res.url || url, status: res.status, body: null, error: `Unsupported content-type ${contentType}` };
    }
    if (length > CRAWL.maxHtmlBytes) {
      return { finalUrl: res.url || url, status: res.status, body: null, error: 'Response too large' };
    }
    const body = (await res.text()).slice(0, CRAWL.maxHtmlBytes);
    return { finalUrl: res.url || url, status: res.status, body, error: null };
  } catch (error) {
    const message =
      error instanceof Error && error.name === 'AbortError'
        ? 'Timed out'
        : error instanceof Error
          ? error.message
          : 'Fetch failed';
    return { finalUrl: url, status: null, body: null, error: message };
  } finally {
    clearTimeout(timeoutId);
  }
};
