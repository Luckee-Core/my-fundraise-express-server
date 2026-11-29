/** Extracts `<loc>` URLs from a sitemap or sitemap index XML body. */
export const parseSitemapUrls = (xml: string): string[] =>
  [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((match) => match[1].replace(/&amp;/g, '&'));
