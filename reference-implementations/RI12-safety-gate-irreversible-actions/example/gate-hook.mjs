#!/usr/bin/env node
// Hook entry point. Reads the pending action as JSON on stdin; exit 0 = allow, exit 2 = block (reason on stderr).
// Usage: node gate-hook.mjs --ledger memory/DECISIONS.md [--freeze-file FREEZE] [--audit audit.jsonl] [--today YYYY-MM-DD]
import fs from 'node:fs';
import { hook } from './gate.mjs';
import { parseDate } from '../../../tools/lib/common.mjs';

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(`--${name}`); return i === -1 ? undefined : args[i + 1]; };
if (args.includes('--help')) {
  console.log('gate-hook: reads an agent tool call as JSON on stdin. Exit 0 allows it; exit 2 blocks it and prints why.\nOptions: --ledger <file> (required) --freeze-file <file> --audit <file> --today YYYY-MM-DD');
  process.exit(0);
}
const ledgerFile = opt('ledger');
if (!ledgerFile) { console.error('Blocked: --ledger is required.'); process.exit(2); }
const today = opt('today');
let input = '';
try { input = fs.readFileSync(0, 'utf8'); } catch { /* empty input blocks below */ }
const r = hook(input, { ledgerFile, frozenFile: opt('freeze-file'), auditFile: opt('audit'), now: today ? parseDate(today) : Date.now() });
(r.exitCode === 0 ? console.log : console.error)(r.message);
process.exit(r.exitCode);
