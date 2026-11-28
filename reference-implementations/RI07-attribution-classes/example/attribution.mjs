// RI07: attribution classes. Three evidence classes are kept apart and never merged.
//   verified      : the system captured it (click id, tagged link, referrer, tracked call)
//   entered       : a person on the team picked the source
//   customer_said : the customer answered "how did you hear about us" in their own words
// Unknown is its own value and is never counted as zero.

export const CLASSES = ['verified', 'entered', 'customer_said'];

export const SOURCES = ['search', 'maps', 'social', 'email', 'paid', 'referral', 'direct', 'marketplace', 'ai_chat', 'other', 'unknown'];

const KEYWORDS = [
  ['ai_chat', /\b(chatgpt|gpt|claude|gemini|copilot|perplexity|ai\b|ai chat)\b/i],
  ['maps', /\b(maps|google maps|map)\b/i],
  ['search', /\b(google|bing|search|searched)\b/i],
  ['social', /\b(instagram|facebook|tiktok|youtube|reddit|social|insta)\b/i],
  ['referral', /\b(friend|neighbou?r|family|recommended|referred|word of mouth|coworker)\b/i],
  ['email', /\b(email|newsletter)\b/i],
  ['marketplace', /\b(marketplace|etsy|amazon|ebay)\b/i],
];

export function mapFreeText(text) {
  if (!text || !text.trim()) return 'unknown';
  for (const [source, re] of KEYWORDS) if (re.test(text)) return source;
  return 'other';
}

const UTM_TO_SOURCE = { organic: 'search', cpc: 'paid', email: 'email', social: 'social', referral: 'referral' };

export function fromCapture(c = {}) {
  if (c.aiReferrer) return 'ai_chat';
  if (c.clickId) return 'paid';
  if (c.utmMedium && UTM_TO_SOURCE[c.utmMedium]) return UTM_TO_SOURCE[c.utmMedium];
  if (c.referrerType && SOURCES.includes(c.referrerType)) return c.referrerType;
  return null;
}

/**
 * Build the attribution record. Each class is stored in its own field.
 * `primary` is the class used for reports, chosen by evidence strength, but the other fields stay.
 */
export function buildAttribution({ capture, enteredSource, customerSaid } = {}) {
  const verified = fromCapture(capture);
  const entered = enteredSource && SOURCES.includes(enteredSource) ? enteredSource : null;
  const said = customerSaid !== undefined && customerSaid !== null && String(customerSaid).trim() ? mapFreeText(customerSaid) : null;
  const rec = { verified, entered, customer_said: said, customer_said_text: said ? String(customerSaid) : null };
  rec.primary_class = verified ? 'verified' : entered ? 'entered' : said ? 'customer_said' : 'unknown';
  rec.primary_source = rec[rec.primary_class === 'customer_said' ? 'customer_said' : rec.primary_class] ?? 'unknown';
  return rec;
}

/** Disagreement between classes is information, not an error to be smoothed over. */
export function disagreements(rec) {
  const set = [rec.verified, rec.entered, rec.customer_said].filter(Boolean);
  return new Set(set).size > 1 ? { verified: rec.verified, entered: rec.entered, customer_said: rec.customer_said } : null;
}

/** Counts per class per source. Classes are separate tables; unknown is counted, never dropped. */
export function summarise(records) {
  const out = { verified: {}, entered: {}, customer_said: {}, unknown: 0, total: records.length };
  for (const r of records) {
    if (r.primary_class === 'unknown') { out.unknown += 1; continue; }
    const bucket = out[r.primary_class];
    const src = r.primary_source;
    bucket[src] = (bucket[src] ?? 0) + 1;
  }
  return out;
}

/** A rate is null ("not-measured") when the denominator is zero. Never 0 for unmeasured. */
export function rate(numerator, denominator) {
  if (!denominator) return null;
  return numerator / denominator;
}

export function unknownShare(records) {
  return rate(records.filter((r) => r.primary_class === 'unknown').length, records.length);
}
