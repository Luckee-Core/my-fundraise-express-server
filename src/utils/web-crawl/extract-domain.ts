/** Returns the hostname without a leading `www.`, lowercased; empty string when the URL is invalid. */
export const extractDomain = (raw: string): string => {
  try {
    const withProtocol = /^https?:\/\//i.test(raw.trim()) ? raw.trim() : `https://${raw.trim()}`;
    return new URL(withProtocol).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
};
