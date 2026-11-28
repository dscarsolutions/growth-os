// RI08: outbound message gate. Frequency caps, quiet hours in the RECIPIENT's time zone,
// opt-out, and an honest delivery state machine (no "sent" without a provider receipt).

export const DEFAULT_POLICY = {
  perDay: 1,
  perWeek: 3,
  quietStartHour: 21, // inclusive, recipient local time
  quietEndHour: 8, // exclusive
  transactionalExempt: true, // order/job confirmations are not marketing, but still respect opt-out of that channel
};

export function localHour(date, timeZone) {
  const h = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hour12: false, timeZone }).format(date);
  return Number(h) % 24;
}

export function inQuietHours(date, timeZone, policy = DEFAULT_POLICY) {
  const h = localHour(date, timeZone);
  const { quietStartHour: s, quietEndHour: e } = policy;
  return s > e ? h >= s || h < e : h >= s && h < e;
}

function nextQuietEnd(date, timeZone, policy) {
  // Step forward in 15-minute increments until quiet hours end (max 48h).
  let t = date.getTime();
  for (let i = 0; i < 48 * 4; i++) {
    t += 15 * 60 * 1000;
    if (!inQuietHours(new Date(t), timeZone, policy)) return new Date(t);
  }
  return null;
}

/**
 * @param {{kind:'marketing'|'transactional', channel:string, now:Date, timeZone:string,
 *          history:{channel:string, at:Date, state:string}[], optedOut:string[], policy?:object}} i
 * Only history entries in state 'sent' or 'delivered' count toward caps (a draft or failure did not reach anyone).
 */
export function decide({ kind, channel, now, timeZone, history, optedOut = [], policy = DEFAULT_POLICY }) {
  if (optedOut.includes(channel)) return { allow: false, reason: 'opted_out' };
  if (kind === 'transactional' && policy.transactionalExempt) return { allow: true, reason: 'transactional' };
  if (!timeZone) return { allow: false, reason: 'unknown_time_zone' }; // fail closed
  if (inQuietHours(now, timeZone, policy)) {
    return { allow: false, reason: 'quiet_hours', nextAllowedAt: nextQuietEnd(now, timeZone, policy) };
  }
  const counted = history.filter((m) => m.channel === channel && ['sent', 'delivered'].includes(m.state));
  const dayAgo = now.getTime() - 24 * 3600 * 1000;
  const weekAgo = now.getTime() - 7 * 24 * 3600 * 1000;
  const inDay = counted.filter((m) => m.at.getTime() > dayAgo);
  const inWeek = counted.filter((m) => m.at.getTime() > weekAgo);
  if (inDay.length >= policy.perDay) {
    const oldest = Math.min(...inDay.map((m) => m.at.getTime()));
    return { allow: false, reason: 'daily_cap', nextAllowedAt: new Date(oldest + 24 * 3600 * 1000) };
  }
  if (inWeek.length >= policy.perWeek) {
    const oldest = Math.min(...inWeek.map((m) => m.at.getTime()));
    return { allow: false, reason: 'weekly_cap', nextAllowedAt: new Date(oldest + 7 * 24 * 3600 * 1000) };
  }
  return { allow: true, reason: 'ok' };
}

// ---- Honest message states: drafted -> handed_off -> sent (needs receipt) -> delivered | failed ----

const NEXT = {
  drafted: ['handed_off', 'cancelled'],
  handed_off: ['sent', 'failed', 'cancelled'],
  sent: ['delivered', 'failed'],
  delivered: [],
  failed: ['handed_off'],
  cancelled: [],
};

export function newMessage({ id, channel, body }) {
  return { id, channel, body, state: 'drafted', history: [{ state: 'drafted' }] };
}

export function advance(msg, to, evidence = {}) {
  if (!NEXT[msg.state]?.includes(to)) throw new Error(`illegal transition ${msg.state} -> ${to}`);
  if (to === 'sent' && !evidence.providerReceiptId) throw new Error('cannot mark sent without a provider receipt id');
  if (to === 'delivered' && !evidence.providerReceiptId && !msg.providerReceiptId) throw new Error('cannot mark delivered without a receipt');
  if (to === 'failed' && !evidence.reason) throw new Error('failed needs a reason');
  const next = { ...msg, state: to, history: [...msg.history, { state: to, ...evidence }] };
  if (evidence.providerReceiptId) next.providerReceiptId = evidence.providerReceiptId;
  return next;
}

/** Human-readable status the founder sees. A hand-off is never described as sent. */
export function describeState(msg) {
  switch (msg.state) {
    case 'drafted': return 'Drafted. Nothing has left the system.';
    case 'handed_off': return 'Handed to the sending service. Not confirmed as sent yet.';
    case 'sent': return `Sent (receipt ${msg.providerReceiptId}).`;
    case 'delivered': return 'Delivered.';
    case 'failed': return 'Failed. The recipient did not get this message.';
    default: return 'Cancelled.';
  }
}
