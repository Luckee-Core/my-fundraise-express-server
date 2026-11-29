/**
 * Returns the `Disallow` path prefixes that apply to all user agents (`User-agent: *`) in a robots.txt body.
 */
export const parseRobotsDisallow = (robotsTxt: string): string[] => {
  const disallow: string[] = [];
  let appliesToAll = false;
  let sawRuleSinceAgent = false;
  for (const rawLine of robotsTxt.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*/, '').trim();
    if (!line) continue;
    const [rawKey, ...rest] = line.split(':');
    const key = rawKey.trim().toLowerCase();
    const value = rest.join(':').trim();
    if (key === 'user-agent') {
      if (sawRuleSinceAgent) appliesToAll = false;
      sawRuleSinceAgent = false;
      if (value === '*') appliesToAll = true;
    } else if (key === 'disallow' || key === 'allow') {
      sawRuleSinceAgent = true;
      if (key === 'disallow' && appliesToAll && value) disallow.push(value);
    }
  }
  return disallow;
};

/** True when `url`'s path is not blocked by any of the given `Disallow` prefixes. */
export const isAllowedByRobots = (url: string, disallow: string[]): boolean => {
  const path = new URL(url).pathname;
  return !disallow.some((prefix) => prefix === '/' || path.startsWith(prefix));
};
