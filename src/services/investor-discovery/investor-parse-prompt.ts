/** System prompt + output schema for the parse call (model: investor_parse in ai/model-config). */

export const INVESTOR_PARSE_SYSTEM_PROMPT = `You extract startup investors from web pages for a founder's fundraising research.

The pages are either (a) a single investor's own website (home, team, thesis, portfolio pages) or (b) an article or list that names several investors.

Return every investor the pages describe. An investor is a venture capital firm, an individual angel investor, an angel group or network, an accelerator that invests, a corporate venture arm, or a family office that invests in startups.

Rules:
- Do NOT return portfolio companies, startups, service providers, law firms, banks, or the article's author or publisher.
- On an investor's own site, return the firm once. List its partners in "people" instead of as separate investors.
- On a list article, return each listed investor separately.
- "quote" must be copied verbatim from the page text (one or two sentences, max 300 characters) and must show this is an investor. Never paraphrase.
- "source_page_id" is the id in the [page:...] header of the page the quote came from.
- Use null or [] when a field isn't stated. Do not guess check sizes, stages, sectors, or locations.
- "stages" use short labels: pre-seed, seed, series-a, series-b, growth.
- "website" is the investor's own site when shown (not the article URL).
- Return {"investors": []} when the pages contain no investors.`;

/**
 * Parse system prompt for a run. With a local-only target area, the model returns only investors
 * tied to that area (cuts national list articles down before they cost output tokens); the code
 * re-checks every result with `mentionsTargetArea`.
 */
export const buildInvestorParseSystemPrompt = (targetArea: { label: string; isLocalOnly: boolean } | null): string => {
  if (!targetArea) return `${INVESTOR_PARSE_SYSTEM_PROMPT}\n- Set "target_area_evidence" to null.`;
  const scopeRule = targetArea.isLocalOnly
    ? `Only return investors that are based in ${targetArea.label} or that the page explicitly says invest in or focus on ${targetArea.label}. Skip every other investor, even on a list article.`
    : `Return investors from anywhere.`;
  return `${INVESTOR_PARSE_SYSTEM_PROMPT}

Target area: ${targetArea.label}.
- ${scopeRule}
- "location" is the investor's own city/state as stated on the page (e.g. "Wayne, PA"), not the article's topic.
- "target_area_evidence" is a verbatim quote from the page that ties this investor to ${targetArea.label} (based there, office there, or invests there), or null if the page has none.`;
};

const nullableString = { anyOf: [{ type: 'string' }, { type: 'null' }] };

export const INVESTOR_PARSE_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['investors'],
  properties: {
    investors: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: [
          'name',
          'investor_type',
          'firm',
          'people',
          'location',
          'stages',
          'sectors',
          'check_size',
          'website',
          'source_page_id',
          'quote',
          'target_area_evidence',
        ],
        properties: {
          name: { type: 'string' },
          investor_type: {
            type: 'string',
            enum: ['vc', 'angel', 'angel_group', 'accelerator', 'corporate_vc', 'family_office', 'unknown'],
          },
          firm: nullableString,
          people: {
            type: 'array',
            items: {
              type: 'object',
              additionalProperties: false,
              required: ['name', 'title'],
              properties: { name: { type: 'string' }, title: nullableString },
            },
          },
          location: nullableString,
          stages: { type: 'array', items: { type: 'string' } },
          sectors: { type: 'array', items: { type: 'string' } },
          check_size: nullableString,
          website: nullableString,
          source_page_id: { type: 'string' },
          quote: { type: 'string' },
          target_area_evidence: nullableString,
        },
      },
    },
  },
} as const;
