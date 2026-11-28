// RI04: intent-named conversion events with placement labels, dedupe IDs, and no personal data.

export const PLACEMENTS = ['header', 'footer', 'sticky_bar', 'product_page', 'cart', 'checkout', 'contact_page', 'inline', 'thank_you'];
export const CONTACT_METHODS = ['call', 'email', 'chat', 'form', 'map'];

const EMAIL = /[^\s@]+@[^\s@]+\.[^\s@]+/;
const PHONE = /(?:\+?\d[\s().-]?){7,}/;

const ALLOWED = {
  purchase: ['order_id', 'value', 'currency', 'items', 'placement'],
  add_to_cart: ['value', 'currency', 'items', 'placement'],
  lead: ['lead_id', 'form', 'placement'],
  contact: ['method', 'placement'],
};
const ITEM_FIELDS = ['sku', 'quantity', 'price'];

function looksPersonal(v) {
  return typeof v === 'string' && (EMAIL.test(v) || PHONE.test(v));
}

function clean(name, params) {
  const out = {};
  for (const k of ALLOWED[name]) {
    if (params[k] === undefined) continue;
    if (k === 'items') {
      out.items = params.items.map((it) => Object.fromEntries(ITEM_FIELDS.filter((f) => it[f] !== undefined).map((f) => [f, it[f]])));
    } else out[k] = params[k];
  }
  // Reject, do not silently pass, any value that looks like personal data.
  const scan = JSON.stringify(out, (_k, v) => v);
  for (const v of Object.values(flatten(out))) {
    if (looksPersonal(v)) throw new Error(`personal data detected in event ${name}; event dropped`);
  }
  void scan;
  return out;
}

function flatten(o, acc = {}, p = '') {
  for (const [k, v] of Object.entries(o)) {
    if (v && typeof v === 'object') flatten(v, acc, `${p}${k}.`);
    else acc[p + k] = v;
  }
  return acc;
}

/** Stable id so the browser and the server can both send an event and the platform keeps one. */
export function dedupeId(name, params) {
  switch (name) {
    case 'purchase': return `purchase_${params.order_id}`;
    case 'lead': return `lead_${params.lead_id}`;
    case 'add_to_cart': return `atc_${params.items.map((i) => i.sku).sort().join('+')}_${params.cartToken ?? 'c'}`;
    case 'contact': return `contact_${params.method}_${params.placement}_${params.bucket ?? 'b'}`;
    default: throw new Error('unknown event');
  }
}

function validate(name, p) {
  if (!ALLOWED[name]) throw new Error(`unknown event ${name}`);
  if (p.placement !== undefined && !PLACEMENTS.includes(p.placement)) throw new Error('unknown placement');
  if (name === 'purchase') {
    if (!p.order_id) throw new Error('purchase needs order_id');
    if (typeof p.value !== 'number' || p.value < 0) throw new Error('purchase needs numeric value');
    if (!/^[A-Z]{3}$/.test(p.currency ?? '')) throw new Error('purchase needs ISO currency');
  }
  if (name === 'add_to_cart' && !(p.items?.length > 0)) throw new Error('add_to_cart needs items');
  if (name === 'lead' && !p.lead_id) throw new Error('lead needs lead_id');
  if (name === 'contact') {
    if (!CONTACT_METHODS.includes(p.method)) throw new Error('unknown contact method');
    if (!p.placement) throw new Error('contact needs placement');
  }
}

/**
 * @param {{send:(e:object)=>void, enabled:boolean, bucketMs?:number, now?:()=>number}} cfg
 */
export function createTracker({ send, enabled, bucketMs = 30 * 60 * 1000, now = Date.now }) {
  const seen = new Set();
  return {
    track(name, params = {}) {
      validate(name, params);
      const id = dedupeId(name, { ...params, bucket: Math.floor(now() / bucketMs) });
      if (!enabled) return { sent: false, reason: 'disabled', id };
      if (seen.has(id)) return { sent: false, reason: 'duplicate', id };
      const payload = clean(name, params);
      seen.add(id);
      send({ name, event_id: id, ...payload });
      return { sent: true, id };
    },
  };
}
