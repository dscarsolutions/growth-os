// RI11 example: the pre-push record check = ledger lint + privacy guard, built on the Growth OS tools.
// A business on another stack can reimplement SPEC.md; this file shows the wiring.
import { lintLedger } from '../../../tools/ledger-lint.mjs';
import { scanTree, loadDenylist } from '../../../tools/privacy-guard.mjs';
import { Findings } from '../../../tools/lib/common.mjs';

/**
 * Check an instance folder. Returns { ok, findings } where findings are plain-English problems.
 * options: { today, denylistText, allowPaths, baseDir }
 */
export function recordCheck(root, { today, denylistText, allowPaths = [], baseDir } = {}) {
  const f = new Findings();
  lintLedger(root, { findings: f, today, 'base-dir': baseDir });
  scanTree(root, { findings: f, denylist: denylistText ? loadDenylist(denylistText) : [], allowPaths });
  return { ok: f.errors.length === 0, findings: f.items };
}

/** A push is allowed only when ok. The caller (a git hook) maps this to an exit code. */
export const pushExitCode = (result) => (result.ok ? 0 : 1);
