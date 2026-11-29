import * as cheerio from 'cheerio';

export type HtmlToTextResult = {
  title: string | null;
  text: string;
  publishedAt: string | null;
};

const PUBLISHED_META = [
  'meta[property="article:published_time"]',
  'meta[name="article:published_time"]',
  'meta[name="date"]',
  'meta[name="pubdate"]',
  'meta[itemprop="datePublished"]',
];

const toIsoOrNull = (value: string | undefined): string | null => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
};

/**
 * Extracts readable text, title, and publish date from HTML.
 * Drops scripts, styles, and chrome (nav / header / footer) so the text is the page body;
 * links in that chrome are read separately by `extractSectionLinks`.
 */
export const htmlToText = (html: string, maxChars: number): HtmlToTextResult => {
  const $ = cheerio.load(html);
  const title = $('title').first().text().trim() || $('h1').first().text().trim() || null;

  let publishedAt: string | null = null;
  for (const selector of PUBLISHED_META) {
    publishedAt = toIsoOrNull($(selector).attr('content'));
    if (publishedAt) break;
  }
  if (!publishedAt) publishedAt = toIsoOrNull($('time[datetime]').first().attr('datetime'));

  $('script, style, noscript, svg, iframe, template, form, nav, header, footer').remove();
  const root = $('main').length ? $('main') : $('body');
  root.find('br, p, div, li, h1, h2, h3, h4, h5, h6, tr, section, article').each((_, el) => {
    $(el).append('\n');
  });
  const text = root
    .text()
    .replace(/[ \t\f\v ]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n')
    .trim()
    .slice(0, maxChars);

  return { title, text, publishedAt };
};
