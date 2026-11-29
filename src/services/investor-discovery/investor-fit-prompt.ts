/** System prompt + output schema for the fit call (model: investor_fit in ai/model-config). */

export const INVESTOR_FIT_SYSTEM_PROMPT = `You assess how well an investor fits a startup's current fundraise.

You get the startup's business context, what the founder is looking for in this search, and one investor with verbatim evidence quotes from the web.

Score 0–100 for how worthwhile a first meeting would be:
- 80–100: clear match on stage and sector, and check size / geography don't rule it out.
- 50–79: partial match, or a strong match with missing information.
- 20–49: weak match (wrong stage or sector focus, or stated exclusions).
- 0–19: clear mismatch.

Rate stage, sector, check size, and geography fit separately as strong, partial, weak, or unknown. Use unknown when the evidence doesn't say; missing information is not a mismatch.
Base every reason on the evidence or the business context. Keep reasons and red flags to one short sentence each, at most four of each.`;

const level = { type: 'string', enum: ['strong', 'partial', 'weak', 'unknown'] };

export const INVESTOR_FIT_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['score', 'stage_fit', 'sector_fit', 'check_fit', 'geo_fit', 'reasons', 'red_flags'],
  properties: {
    score: { type: 'integer' },
    stage_fit: level,
    sector_fit: level,
    check_fit: level,
    geo_fit: level,
    reasons: { type: 'array', items: { type: 'string' } },
    red_flags: { type: 'array', items: { type: 'string' } },
  },
} as const;
