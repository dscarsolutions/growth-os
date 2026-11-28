// RI14 example: walk-test run plus a stale-status portfolio, built on the Growth OS tools.
import fs from 'node:fs';
import path from 'node:path';
import { makeSheet, scoreAnswers, reportMarkdown } from '../../../tools/walk-test.mjs';
import { buildStaleReport } from '../../../tools/stale-report.mjs';
import { readProjects } from '../../../tools/lib/instance.mjs';
import { parseDate, isoDay, compactDay } from '../../../tools/lib/common.mjs';

/**
 * Run a walk test end to end. `answer(sheetText)` is the fresh session: it sees only the sheet (never the key).
 * Returns { sheet, score, passed, reportFile }.
 */
export async function runWalkTest(root, { seed, bar = 4, today, tester, answer }) {
  const made = makeSheet(root, { seed, bar, today });
  if (made.error) return { error: made.error };
  const answersText = await answer(made.sheet);
  const scored = scoreAnswers(made.key, answersText);
  const now = parseDate(today);
  const md = reportMarkdown(made.key, scored, { tester, today: now });
  const file = path.join(root, 'reviews', `walk-test-${compactDay(now)}.md`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, md);
  return { sheet: made.sheet, score: scored.score, passed: scored.passed, reportFile: file, key: made.key };
}

/** A one-page portfolio: every project with stage progress and a stale flag. Generated, never hand-edited. */
export function portfolio(root, today) {
  const now = parseDate(today);
  const stale = buildStaleReport(root, now);
  const lines = [`# Portfolio ${isoDay(now)}`, '', '> Generated from the PROJECT.md files. Do not edit.', '', '| Project | Title | State | Stages done | Updated | Status |', '|---|---|---|---|---|---|'];
  for (const p of readProjects(root)) {
    const d = p.data || {};
    const done = p.stages.filter((s) => s.done).length;
    const row = stale.rows.find((r) => r.kind === 'project' && r.name === (d.id || p.dir));
    lines.push(`| ${d.id || p.dir} | ${d.title || ''} | ${d.state || ''} | ${done}/${p.stages.length} | ${d.updated || ''} | ${row ? row.status : '?'} |`);
  }
  return { markdown: lines.join('\n') + '\n', stale: stale.stale };
}
