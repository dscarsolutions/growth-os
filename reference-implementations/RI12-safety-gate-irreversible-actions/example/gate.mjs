// RI12 example: a tool-agnostic safety gate for irreversible or outward agent actions.
// Zero dependencies. Reads the decision ledger (memory/DECISIONS.md) for a recorded authorization.
import fs from 'node:fs';
import path from 'node:path';
import { parseLedger } from '../../../tools/lib/instance.mjs';
import { parseDate, endOfDay } from '../../../tools/lib/common.mjs';

/** Shell and tool patterns. Each rule gives the scope token an authorization must cover. */
export const SHELL_RULES = [
  [/\brm\s+(-[a-z]*[rf][a-z]*\s+)+/i, 'delete.files', 'recursive or forced file delete'],
  [/\bgit\s+push\b/i, 'git.push', 'publishes commits'],
  [/\bgit\s+reset\s+--hard\b/i, 'git.destructive', 'discards work'],
  [/\bgit\s+clean\b.*-[a-z]*f/i, 'git.destructive', 'deletes untracked files'],
  [/\bgit\s+branch\s+-D\b/i, 'git.destructive', 'deletes a branch'],
  [/\bgit\s+push\b.*(--force|-f\b)/i, 'git.destructive', 'rewrites remote history'],
  [/\b(drop|truncate)\s+(table|database)\b/i, 'delete.data', 'destroys data'],
  [/\bdelete\s+from\b/i, 'delete.data', 'deletes rows'],
  [/\bnpm\s+publish\b|\bgh\s+release\s+create\b/i, 'publish.release', 'publishes a release'],
  [/\bgh\s+pr\s+merge\b/i, 'publish.merge', 'merges to the shared branch'],
  [/\b(terraform\s+apply|kubectl\s+(delete|apply)|deploy)\b/i, 'deploy', 'changes live infrastructure'],
  [/\bcurl\b.*(-X|--request)\s*(POST|PUT|PATCH|DELETE)/i, 'http.write', 'sends data to an outside service'],
  [/\b(sendmail|mail\s+-s|mutt)\b/i, 'email.send', 'sends email'],
];
export const TOOL_RULES = [
  [/^(send|post)[_-]?(email|message|sms|dm)|^email[_-]?send/i, 'message.send', 'sends a message'],
  [/publish|^post[_-]/i, 'publish', 'publishes content'],
  [/^(delete|remove|drop)[_-]/i, 'delete.data', 'deletes data'],
  [/charge|refund|payment|^spend|purchase|ad[_-]?budget/i, 'spend', 'moves money'],
  [/dns|domain/i, 'dns.change', 'changes DNS or domains'],
  [/deploy|release/i, 'deploy', 'changes live systems'],
];

/**
 * Classify an action. Input is stack-neutral:
 *   { tool: 'Bash', command: '...' } or { tool: 'send_email', input: {...} } or { scope: 'email.send' } (explicit).
 * Returns { gated, scopes:[{scope, reason}] }.
 */
export function classify(action) {
  const scopes = [];
  const add = (scope, reason) => { if (!scopes.some((s) => s.scope === scope)) scopes.push({ scope, reason }); };
  if (action.scope) add(action.scope, 'declared by the caller');
  const cmd = action.command ?? action.input?.command ?? '';
  if (typeof cmd === 'string' && cmd) {
    // Split compound commands so a safe prefix cannot hide a risky tail.
    for (const part of cmd.split(/&&|\|\||;|\n|\|/)) for (const [re, scope, why] of SHELL_RULES) if (re.test(part)) add(scope, why);
  }
  if (action.tool && !/^(bash|shell|powershell|sh|cmd)$/i.test(action.tool)) {
    for (const [re, scope, why] of TOOL_RULES) if (re.test(action.tool)) add(scope, why);
  }
  return { gated: scopes.length > 0, scopes };
}

/** True when an authorization scope entry covers a needed scope. Bare "*" is never accepted. */
export function scopeCovers(entry, needed) {
  const e = entry.trim().toLowerCase();
  if (!e || e === '*') return false;
  if (e === needed) return true;
  if (e.endsWith('.*')) { const pre = e.slice(0, -2); return needed === pre || needed.startsWith(pre + '.'); }
  return false;
}
const entries = (cell) => cell.split(/[,;]/).map((x) => x.trim()).filter(Boolean);

/**
 * Decide. options: { ledgerText, now (ms), frozen (bool) }.
 * Returns { decision: 'allow'|'block', reason, matched: [DEC ids], needs: [scopes] }.
 */
export function decide(action, { ledgerText, now = Date.now(), frozen = false } = {}) {
  const c = classify(action);
  if (!c.gated) return { decision: 'allow', reason: 'Not an irreversible or outward action.', matched: [], needs: [] };
  const needs = c.scopes.map((s) => s.scope);
  if (frozen) return { decision: 'block', reason: `Freeze switch is on: all outward and irreversible actions are blocked (${needs.join(', ')}).`, matched: [], needs };
  if (!ledgerText) return { decision: 'block', reason: 'No decision ledger could be read, so no authorization can be shown. Blocked.', matched: [], needs };
  const rows = parseLedger(ledgerText).rows.filter((r) => r.Status.trim() === 'current');
  // A "NEVER" authority row wins over any permission.
  for (const r of rows.filter((x) => x.Type.toLowerCase() === 'authority' && /^never\b/i.test(x.Statement.trim()))) {
    const hit = needs.find((n) => entries(r.Scope).some((e) => scopeCovers(e, n)));
    if (hit) return { decision: 'block', reason: `${r.id} says never: "${r.Statement.trim()}" (scope ${hit}). Only a new founder decision can change this.`, matched: [r.id], needs };
  }
  const matched = [];
  const missing = [];
  const why = [];
  for (const n of needs) {
    let found = null;
    for (const r of rows.filter((x) => x.Type.toLowerCase() === 'permission')) {
      const exp = r.Expires.trim();
      const expMs = parseDate(exp);
      const live = exp === 'standing' || (expMs !== null && !exp.includes('T') && endOfDay(expMs) >= now);
      if (!live) continue;
      const src = r.Source.trim();
      if (!src || src === '-') continue;
      if (entries(r.Scope).some((e) => scopeCovers(e, n))) { found = r.id; break; }
    }
    if (found) matched.push(found); else { missing.push(n); }
  }
  if (missing.length) {
    why.push(`No current, unexpired permission with a source covers: ${missing.join(', ')}.`);
    why.push('Ask the founder, record a permission row in memory/DECISIONS.md (with Source and Expires), then retry.');
    return { decision: 'block', reason: why.join(' '), matched, needs };
  }
  return { decision: 'allow', reason: `Authorized by ${[...new Set(matched)].join(', ')}.`, matched: [...new Set(matched)], needs };
}

/** Append one JSON line per decision. */
export function audit(file, action, result, now = Date.now()) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const safe = { tool: action.tool ?? null, command: typeof action.command === 'string' ? action.command.slice(0, 200) : null, scope: action.scope ?? null };
  fs.appendFileSync(file, JSON.stringify({ at: new Date(now).toISOString(), action: safe, decision: result.decision, matched: result.matched, needs: result.needs }) + '\n');
}

/**
 * Generic hook adapter. `stdinText` is JSON like {"tool_name":"Bash","tool_input":{"command":"..."}}
 * (the shape several agent hosts use). Fails closed: anything unreadable blocks.
 * Returns { exitCode: 0 allow | 2 block, message }.
 */
export function hook(stdinText, { ledgerFile, now = Date.now(), frozenFile, auditFile } = {}) {
  let event;
  try { event = JSON.parse(stdinText); } catch { return { exitCode: 2, message: 'Blocked: the hook input was not valid JSON, so the action cannot be checked.' }; }
  if (!event || typeof event !== 'object') return { exitCode: 2, message: 'Blocked: the hook input was empty.' };
  const action = { tool: event.tool_name ?? event.tool, input: event.tool_input ?? event.input, command: (event.tool_input ?? event.input)?.command };
  let ledgerText = null;
  try { ledgerText = fs.readFileSync(ledgerFile, 'utf8'); } catch { /* handled in decide() */ }
  const frozen = !!frozenFile && fs.existsSync(frozenFile);
  const result = decide(action, { ledgerText, now, frozen });
  if (auditFile) audit(auditFile, action, result, now);
  return result.decision === 'allow' ? { exitCode: 0, message: result.reason } : { exitCode: 2, message: `Blocked: ${result.reason}` };
}
