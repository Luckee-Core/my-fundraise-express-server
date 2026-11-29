import * as cheerio from 'cheerio';
import { extractDomain } from './extract-domain';
import { normalizeUrl } from './normalize-url';

export type SectionLinkSource = 'nav' | 'header' | 'footer' | 'link';

export type SectionLink = {
  url: string;
  text: string;
  via: SectionLinkSource;
};

const SKIP_EXTENSIONS = /\.(pdf|jpe?g|png|gif|webp|svg|zip|mp4|mp3|docx?|xlsx?|pptx?)$/i;

/**
 * Collects same-domain links from a page, tagged by where they appear (nav, header, footer, body).
 * The first occurrence of a URL wins, in that priority order.
 */
export const extractSectionLinks = (html: string, pageUrl: string): SectionLink[] => {
  const $ = cheerio.load(html);
  const domain = extractDomain(pageUrl);
  const seen = new Set<string>();
  const links: SectionLink[] = [];

  const collect = (selector: string, via: SectionLinkSource): void => {
    $(selector).each((_, el) => {
      const href = $(el).attr('href');
      if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) return;
      const url = normalizeUrl(href, pageUrl);
      if (!url || seen.has(url) || SKIP_EXTENSIONS.test(new URL(url).pathname)) return;
      if (extractDomain(url) !== domain) return;
      seen.add(url);
      links.push({ url, text: $(el).text().replace(/\s+/g, ' ').trim().slice(0, 120), via });
    });
  };

  collect('nav a[href]', 'nav');
  collect('header a[href]', 'header');
  collect('footer a[href]', 'footer');
  collect('a[href]', 'link');
  return links;
};
