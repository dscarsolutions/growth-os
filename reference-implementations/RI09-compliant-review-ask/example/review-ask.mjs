// RI09: compliant review ask. One ask per order or job, link only, no incentive, no scripted text,
// no filtering of who gets asked by expected sentiment.

const INCENTIVE = /\b(discount|coupon|free|gift|reward|voucher|credit|refund|prize|giveaway|enter(ed)? (to|into) win|% off|cash)\b/i;
const GATING = /\b(only if|if you(?:'| a)re (happy|satisfied)|if you loved|happy with)\b/i;
const SCRIPTED = /\b(say that|write that|mention (that|our)|include the words|use the (words|phrase)|suggested (review|text))\b/i;
const STARS = /\b[1-5]\s*-?\s*stars?\b|★|⭐/i;

export function validateAskMessage(text) {
  const problems = [];
  if (INCENTIVE.test(text)) problems.push('mentions an incentive');
  if (GATING.test(text)) problems.push('filters by satisfaction');
  if (SCRIPTED.test(text)) problems.push('suggests what to write');
  if (STARS.test(text)) problems.push('mentions a star rating');
  const links = text.match(/https:\/\/\S+/g) ?? [];
  if (links.length !== 1) problems.push(`needs exactly one https link, found ${links.length}`);
  return problems;
}

export function buildAsk({ firstName, businessName, reviewUrl }) {
  const greeting = firstName ? `Hi ${firstName}, ` : 'Hi, ';
  const text = `${greeting}thanks for choosing ${businessName}. If you would like to share your experience, you can leave a review here: ${reviewUrl}`;
  const problems = validateAskMessage(text);
  if (problems.length) throw new Error('ask message invalid: ' + problems.join('; '));
  return text;
}

/**
 * @param {{id:string, type:'order'|'job', status:string, completedAt?:Date, openIssue?:boolean, optedOut?:boolean}} item
 * @param {{asks:{itemId:string}[], now:Date, minDaysAfter?:number, maxDaysAfter?:number}} ctx
 */
export function canAsk(item, { asks, now, minDaysAfter = 3, maxDaysAfter = 30 }) {
  if (item.optedOut) return { ok: false, reason: 'opted_out' };
  if (asks.some((a) => a.itemId === item.id)) return { ok: false, reason: 'already_asked' };
  if (item.status !== 'completed' || !item.completedAt) return { ok: false, reason: 'not_completed' };
  if (item.openIssue) return { ok: false, reason: 'open_issue_resolve_first' };
  const days = (now.getTime() - item.completedAt.getTime()) / 86_400_000;
  if (days < minDaysAfter) return { ok: false, reason: 'too_soon', eligibleAt: new Date(item.completedAt.getTime() + minDaysAfter * 86_400_000) };
  if (days > maxDaysAfter) return { ok: false, reason: 'too_late' };
  return { ok: true };
}

/** The ask is generated for every eligible item. There is deliberately no sentiment input. */
export function planAsks(items, ctx) {
  return items.filter((i) => canAsk(i, ctx).ok).map((i) => ({ itemId: i.id }));
}
