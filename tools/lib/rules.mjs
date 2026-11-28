// Parser for the machine-read parts of MODULE.md: rules (section 3) and done criteria (section 10).
export const LABELS = ['D-PROVEN', 'D-OBSERVED', 'D-IMPLEMENTED', 'D-REJECTED', 'EXT', 'HYP'];
export const EVIDENCE_TYPES = ['brief', 'commit', 'draft-id', 'file', 'test-report', 'review', 'approval', 'live-check', 'read-back', 'acceptance', 'export', 'screenshot'];
export const HEADINGS = [
  '1. Purpose', '2. When it applies', '3. Rules', '4. Procedure', '5. Templates and prompts', '6. Reference implementations',
  '7. Worked example', '8. Failure modes and anti-patterns', '9. Metrics', '10. Done criteria',
  '11. Dependencies, cost and effort', '12. Adapters', '13. Review date',
];

/** Lines of the "## 3. Rules" section (with 1-based line numbers into the file). */
function sectionLines(text, headingRe) {
  const lines = text.split(/\r?\n/);
  const out = [];
  let on = false, fence = false;
  lines.forEach((l, i) => {
    if (/^\s*```/.test(l)) fence = !fence;
    const h = !fence && /^##\s+(.+?)\s*$/.exec(l);
    if (h) { on = headingRe.test(h[1]); return; }
    if (on) out.push({ text: l, line: i + 1 });
  });
  return out;
}

/**
 * Parse rules. Returns [{id, title, line, labelLine, labels:[...], body:[lines], fields:{why,evidence,source,verifyBy,testIt,doInstead}}]
 */
export function parseRules(text) {
  const sec = sectionLines(text, /^3\.\s*Rules/i);
  const rules = [];
  let cur = null;
  for (const { text: l, line } of sec) {
    const h = /^###\s+([A-Z]\d{2}-R\d{2,3})\s+[—–-]+\s+(.+?)\s*$/.exec(l);
    if (h) { cur = { id: h[1], title: h[2], line, body: [], fields: {} }; rules.push(cur); continue; }
    if (/^###\s/.test(l)) { cur = null; continue; }
    if (cur) cur.body.push(l);
  }
  for (const r of rules) {
    const first = r.body.findIndex((l) => l.trim() !== '');
    r.labelLine = first === -1 ? '' : r.body[first];
    r.labels = [...r.labelLine.matchAll(/`\[([A-Z-]+)\]`/g)].map((m) => m[1]);
    r.labelFormatOk = /^`\[[A-Z-]+\]`\s+\S/.test(r.labelLine) && r.labels.length === 1;
    const content = first === -1 ? [] : r.body.slice(first + 1);
    r.extraLabels = content.filter((l) => /^\s*`\[(D-[A-Z]+|EXT|HYP)\]`/.test(l)).length;
    r.instruction = r.labelLine.replace(/^`\[[A-Z-]+\]`\s*/, '').trim();
    const field = (name) => {
      const re = new RegExp(`^\\s*[-*]\\s+\\*\\*${name}:\\*\\*\\s*(.*)$`, 'i');
      const hits = [];
      content.forEach((l, i) => {
        const m = re.exec(l);
        if (m) {
          let v = m[1];
          let j = i + 1;
          while (j < content.length && content[j].trim() !== '' && !/^\s*[-*]\s+\*\*/.test(content[j]) && /^\s{2,}\S/.test(content[j])) { v += ' ' + content[j].trim(); j++; }
          hits.push(v.trim());
        }
      });
      return hits;
    };
    r.fields = {
      why: field('Why'), evidence: field('Evidence'), source: field('Source'), testIt: field('Test it'),
      doInstead: field('Do instead'),
    };
    const verify = /\*\*Verify by:\*\*\s*(\d{4}-\d{2}-\d{2})/.exec(content.join('\n'));
    r.verifyBy = verify ? verify[1] : null;
  }
  return rules;
}

/** Which sub-lines each label needs. */
export function requiredFields(label) {
  switch (label) {
    case 'D-PROVEN': case 'D-OBSERVED': case 'D-IMPLEMENTED': return ['why', 'evidence'];
    case 'D-REJECTED': return ['why', 'evidence', 'doInstead'];
    case 'EXT': return ['why', 'source'];
    case 'HYP': return ['why', 'testIt'];
    default: return [];
  }
}

/** Parse done criteria under "### P1/P2/P3" inside "## 10. Done criteria". */
export function parseCriteria(text) {
  const sec = sectionLines(text, /^10\.\s*Done criteria/i);
  const levels = { P1: [], P2: [], P3: [] };
  const seenHeads = [];
  let cur = null;
  for (const { text: l, line } of sec) {
    const h = /^###\s+(P[123])\s*$/.exec(l);
    if (h) { cur = h[1]; seenHeads.push(cur); continue; }
    if (/^###\s/.test(l)) { cur = null; continue; }
    if (cur && /^\s*-\s*\[[ xX]\]/.test(l)) levels[cur].push({ text: l, line });
  }
  return { levels, seenHeads };
}

export const CRITERION_RE = /^- \[[ xX]\] \*\*([A-Z]\d{2})-(P[123])-(\d{2})\*\* (.+)$/;
