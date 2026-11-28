// RI05: consent defaults by region. The region table is data; the founder/legal review owns its content.
// The codes below are an EXAMPLE table, not legal advice. Verify against current law before use.

export const REGION_TABLE = {
  // opt-in: nothing non-essential runs before an explicit yes
  optIn: ['DE', 'FR', 'IT', 'ES', 'NL', 'IE', 'PL', 'SE', 'GB', 'CH', 'NO'],
  // opt-out: runs by default, a visible way to refuse, and browser opt-out signals are honoured
  optOut: ['US'],
};

export const CATEGORIES = ['necessary', 'analytics', 'ads'];

/** Unknown or missing region gets the strictest default. */
export function regionPolicy(countryCode) {
  const c = (countryCode ?? '').toUpperCase();
  if (REGION_TABLE.optIn.includes(c)) {
    return { region: c, mode: 'opt-in', banner: true, defaults: { necessary: true, analytics: false, ads: false } };
  }
  if (REGION_TABLE.optOut.includes(c)) {
    return { region: c, mode: 'opt-out', banner: false, optOutLink: true, defaults: { necessary: true, analytics: true, ads: true } };
  }
  return { region: c || 'unknown', mode: 'opt-in', banner: true, defaults: { necessary: true, analytics: false, ads: false } };
}

/**
 * @param {{country?:string, stored?:Partial<Record<'analytics'|'ads',boolean>>, globalPrivacySignal?:boolean}} input
 * Stored choice always wins over the default, except that a browser opt-out signal
 * turns ads off in opt-out regions when the visitor has not chosen.
 */
export function effectiveConsent({ country, stored, globalPrivacySignal = false }) {
  const policy = regionPolicy(country);
  const result = { ...policy.defaults };
  if (policy.mode === 'opt-out' && globalPrivacySignal) result.ads = false;
  for (const k of ['analytics', 'ads']) {
    if (stored && typeof stored[k] === 'boolean') result[k] = stored[k];
  }
  const decided = !!stored && ['analytics', 'ads'].some((k) => typeof stored[k] === 'boolean');
  return { ...result, showBanner: policy.banner && !decided, mode: policy.mode, optOutLink: !!policy.optOutLink };
}

/** Which scripts may run now. A script declares its category; necessary is always allowed. */
export function allowedScripts(scripts, consent) {
  return scripts.filter((s) => s.category === 'necessary' || consent[s.category] === true);
}

/**
 * The privacy policy must match what actually runs.
 * @param {string[]} declared tool ids named in the policy
 * @param {{id:string, category:string}[]} runtime tools found in the built site
 */
export function policyMismatches(declared, runtime) {
  const d = new Set(declared);
  const r = new Set(runtime.map((t) => t.id));
  return {
    runsButNotDeclared: [...r].filter((x) => !d.has(x)).sort(),
    declaredButNotRunning: [...d].filter((x) => !r.has(x)).sort(),
  };
}
