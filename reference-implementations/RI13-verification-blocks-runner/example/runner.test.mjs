import test from 'node:test';
import assert from 'node:assert/strict';
import { runBlocks, runChecks, validateBlock, stubJudge, formatReport } from './runner.mjs';

const passJudge = stubJudge();
const mk = (id, run, checks, extra = {}) => ({ id, criteria: `criteria for ${id}`, run, checks: checks ?? [{ name: 'non-empty', check: (w) => (typeof w === 'string' && w.length > 0) || 'empty' }], ...extra });

test('a block that passes its code checks and the judge is verified on the first attempt', async () => {
  const r = await runBlocks([mk('a', async () => ({ work: 'hello' }))], { judge: passJudge });
  assert.equal(r.status, 'verified');
  assert.equal(r.blocks[0].attempts, 1);
  assert.equal(r.blocks[0].fixRounds, 0);
  assert.deepEqual(r.verified, { a: 'hello' });
});

test('code checks run before the judge: a failing check never reaches the judge', async () => {
  let judged = 0;
  const judge = async () => { judged++; return { verdict: 'pass', findings: [] }; };
  const r = await runBlocks([mk('a', async () => ({ work: '' }))], { judge });
  assert.equal(judged, 0);
  assert.equal(r.status, 'escalated');
});

test('fix rounds: feedback is passed to the author; success on round 2 is verified', async () => {
  const seen = [];
  const run = async ({ attempt, feedback }) => { seen.push({ attempt, feedback }); return { work: attempt < 2 ? '' : 'fixed' }; };
  const r = await runBlocks([mk('a', run)], { judge: passJudge });
  assert.equal(r.status, 'verified');
  assert.equal(r.blocks[0].fixRounds, 2);
  assert.equal(seen[0].feedback, null);
  assert.match(seen[1].feedback[0], /non-empty: empty/);
});

test('max 2 fix rounds, then escalate to the founder; later blocks do not run', async () => {
  let calls = 0, laterRan = false;
  const blocks = [
    mk('a', async () => { calls++; return { work: '' }; }),
    mk('b', async () => { laterRan = true; return { work: 'x' }; }),
  ];
  const r = await runBlocks(blocks, { judge: passJudge });
  assert.equal(calls, 3, 'one attempt plus two fix rounds');
  assert.equal(r.status, 'escalated');
  assert.equal(r.blocks[0].status, 'escalated');
  assert.equal(r.blocks[1].status, 'not-run');
  assert.equal(laterRan, false);
  assert.match(r.escalation.message, /after 2 fix rounds/);
  assert.match(r.escalation.message, /founder/);
});

test('asking for more fix rounds than 2 is capped at 2', async () => {
  let calls = 0;
  await runBlocks([mk('a', async () => { calls++; return { work: '' }; })], { judge: passJudge, maxFixRounds: 10 });
  assert.equal(calls, 3);
});

test('judge failures become feedback; judge pass after a fix verifies', async () => {
  const judge = stubJudge([(w) => (w.includes('TODO') ? 'contains a TODO' : null)]);
  const run = async ({ attempt }) => ({ work: attempt === 0 ? 'text TODO' : 'text done' });
  const r = await runBlocks([mk('a', run)], { judge });
  assert.equal(r.status, 'verified');
  assert.equal(r.blocks[0].history[0].judge.verdict, 'fail');
  assert.deepEqual(r.blocks[0].history[0].judge.findings, ['contains a TODO']);
});

test('the judge gets a fresh, frozen context: only blockId, criteria and work; never author notes or history', async () => {
  let received;
  const judge = async (input) => { received = input; return { verdict: 'pass', findings: [] }; };
  const run = async () => ({ work: { text: 'abc' }, notes: 'I am sure this is perfect' });
  await runBlocks([mk('a', run, [{ name: 'has text', check: (w) => !!w.text }])], { judge });
  assert.deepEqual(Object.keys(received).sort(), ['blockId', 'criteria', 'work']);
  assert.ok(!JSON.stringify(received).includes('perfect'));
  assert.throws(() => { 'use strict'; received.work = 1; }, TypeError);
});

test('a judge that throws counts as a failed judgement, not a pass', async () => {
  const judge = async () => { throw new Error('boom'); };
  const r = await runBlocks([mk('a', async () => ({ work: 'x' }))], { judge });
  assert.equal(r.status, 'escalated');
  assert.match(r.blocks[0].history[0].judge.findings[0], /failed to run: boom/);
});

test('an author step that throws is retried as a fix round', async () => {
  const run = async ({ attempt }) => { if (attempt === 0) throw new Error('network down'); return { work: 'ok' }; };
  const r = await runBlocks([mk('a', run)], { judge: passJudge });
  assert.equal(r.status, 'verified');
  assert.match(r.blocks[0].history[0].codeProblems[0], /author step threw: network down/);
});

test('only verified outputs are passed on to later blocks', async () => {
  let seenByB;
  const blocks = [
    mk('a', async () => ({ work: 'from-a' })),
    mk('b', async ({ verified }) => { seenByB = verified; return { work: 'from-b' }; }),
  ];
  await runBlocks(blocks, { judge: passJudge });
  assert.deepEqual(seenByB, { a: 'from-a' });
});

test('block size limit: an oversized block fails and must be split', () => {
  const b = mk('a', async () => ({ work: 'x' }), undefined, { maxChars: 10 });
  assert.match(runChecks(b, 'x'.repeat(11))[0], /^size:/);
  assert.deepEqual(runChecks(b, 'x'.repeat(10)), []);
});

test('a check that throws is a failure; a check returning false-like text reports its message', () => {
  const b = mk('a', async () => ({}), [{ name: 'boom', check: () => { throw new Error('bad input'); } }, { name: 'msg', check: () => 'wrong shape' }, { name: 'ok', check: () => true }]);
  assert.deepEqual(runChecks(b, 'x'), ['boom: the check threw: bad input', 'msg: wrong shape']);
});

test('block definitions are validated before anything runs', async () => {
  assert.ok(validateBlock({ id: 'a', criteria: 'c', run() {}, checks: [] }).some((p) => /at least one code check/.test(p)));
  assert.ok(validateBlock({ id: 'a', run() {}, checks: [{ name: 'x', check: () => true }] }).some((p) => /criteria/.test(p)));
  await assert.rejects(() => runBlocks([{ id: 'a' }], { judge: passJudge }), /run\(\)/);
  await assert.rejects(() => runBlocks([mk('a', async () => ({ work: 'x' })), mk('a', async () => ({ work: 'x' }))], { judge: passJudge }), /unique/);
  await assert.rejects(() => runBlocks([mk('a', async () => ({ work: 'x' }))], {}), /judge/);
});

test('formatReport lists attempts, failures and the escalation line', async () => {
  const r = await runBlocks([mk('a', async () => ({ work: '' }))], { judge: passJudge });
  const text = formatReport(r);
  assert.match(text, /Result: escalated/);
  assert.match(text, /a: escalated \(3 attempts, 2 fix rounds\)/);
  assert.match(text, /ESCALATE:/);
});
