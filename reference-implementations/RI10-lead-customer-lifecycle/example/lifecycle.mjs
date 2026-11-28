// RI10: prospects are not customers. A prospect becomes a customer only when committed work exists.
// Closing a prospect needs a reason. Intake questions let the enquirer self-qualify.

export const PROSPECT_STAGES = ['new', 'contacted', 'qualified', 'quoted'];
export const CLOSE_REASONS = ['no_response', 'price', 'timing', 'went_elsewhere', 'not_a_fit', 'out_of_area', 'duplicate', 'spam', 'withdrew'];

const FLOW = {
  new: ['contacted', 'qualified', 'closed'],
  contacted: ['qualified', 'quoted', 'closed'],
  qualified: ['quoted', 'converted', 'closed'],
  quoted: ['converted', 'closed'],
  closed: ['new'], // reopen
};

export function newProspect({ id, source, createdAt }) {
  if (!source) throw new Error('prospect needs a source');
  return { id, kind: 'prospect', stage: 'new', source, createdAt, log: [{ to: 'new', at: createdAt }] };
}

/**
 * @param {object} rec prospect or customer
 * @param {string} to next stage
 * @param {{at:Date, reason?:string, note?:string, commitment?:{type:'order'|'job'|'deal'|'subscription', id:string}}} data
 */
export function transition(rec, to, data) {
  if (rec.kind === 'customer') throw new Error('customers do not move through prospect stages');
  if (!FLOW[rec.stage]?.includes(to)) throw new Error(`illegal transition ${rec.stage} -> ${to}`);
  if (to === 'closed') {
    if (!CLOSE_REASONS.includes(data.reason)) throw new Error('closing needs a valid reason');
    return { ...rec, stage: 'closed', closeReason: data.reason, log: [...rec.log, { to, at: data.at, reason: data.reason, note: data.note }] };
  }
  if (to === 'converted') {
    const c = data.commitment;
    if (!c || !c.id || !['order', 'job', 'deal', 'subscription'].includes(c.type)) throw new Error('converting needs committed work (order, job, deal or subscription id)');
    return { id: rec.id, kind: 'customer', source: rec.source, convertedAt: data.at, firstCommitment: c, commitments: [c], log: [...rec.log, { to: 'customer', at: data.at, commitment: c }] };
  }
  const { closeReason, ...rest } = rec;
  void closeReason;
  return { ...rest, stage: to, log: [...rec.log, { to, at: data.at }] };
}

export function addCommitment(customer, commitment) {
  if (customer.kind !== 'customer') throw new Error('only customers have commitments');
  if (customer.commitments.some((c) => c.id === commitment.id)) return customer;
  return { ...customer, commitments: [...customer.commitments, commitment] };
}

/** Counts that keep the two populations apart. */
export function pipelineCounts(records) {
  const out = { prospects: {}, customers: 0, closedByReason: {} };
  for (const r of records) {
    if (r.kind === 'customer') { out.customers += 1; continue; }
    out.prospects[r.stage] = (out.prospects[r.stage] ?? 0) + 1;
    if (r.stage === 'closed') out.closedByReason[r.closeReason] = (out.closedByReason[r.closeReason] ?? 0) + 1;
  }
  return out;
}

/**
 * Self-qualifying intake. criteria: [{id, question, required, deal_breaker?: (answer)=>boolean}]
 * Returns fit: 'fit' | 'not_fit' | 'unclear', and the questions still open.
 */
export function qualifyIntake(answers, criteria) {
  const missing = [];
  for (const c of criteria) {
    const a = answers[c.id];
    const empty = a === undefined || a === null || String(a).trim() === '';
    if (empty) { if (c.required) missing.push(c.id); continue; }
    if (c.deal_breaker?.(a)) return { fit: 'not_fit', because: c.id, missing };
  }
  return { fit: missing.length ? 'unclear' : 'fit', missing };
}
