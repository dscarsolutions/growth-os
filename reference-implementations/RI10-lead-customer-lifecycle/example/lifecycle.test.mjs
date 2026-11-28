import test from 'node:test';
import assert from 'node:assert/strict';
import { newProspect, transition, addCommitment, pipelineCounts, qualifyIntake } from './lifecycle.mjs';

const t0 = new Date('2026-05-01T10:00:00Z');
const t1 = new Date('2026-05-02T10:00:00Z');

test('a new enquiry is a prospect with a source, not a customer', () => {
  const p = newProspect({ id: 'p1', source: 'search', createdAt: t0 });
  assert.equal(p.kind, 'prospect');
  assert.equal(p.stage, 'new');
  assert.throws(() => newProspect({ id: 'p2', createdAt: t0 }), /source/);
});

test('prospect becomes customer only with committed work', () => {
  let p = newProspect({ id: 'p1', source: 'search', createdAt: t0 });
  p = transition(p, 'qualified', { at: t1 });
  assert.throws(() => transition(p, 'converted', { at: t1 }), /committed work/);
  assert.throws(() => transition(p, 'converted', { at: t1, commitment: { type: 'quote', id: 'q1' } }), /committed work/);
  const c = transition(p, 'converted', { at: t1, commitment: { type: 'job', id: 'job-7' } });
  assert.equal(c.kind, 'customer');
  assert.equal(c.source, 'search');
  assert.equal(c.firstCommitment.id, 'job-7');
});

test('cannot skip straight from new to converted; illegal moves throw', () => {
  const p = newProspect({ id: 'p1', source: 'direct', createdAt: t0 });
  assert.throws(() => transition(p, 'converted', { at: t1, commitment: { type: 'order', id: 'o1' } }), /illegal/);
  assert.throws(() => transition(p, 'quoted', { at: t1 }), /illegal/);
});

test('closing needs a valid reason and is counted by reason', () => {
  const p = newProspect({ id: 'p1', source: 'social', createdAt: t0 });
  assert.throws(() => transition(p, 'closed', { at: t1 }), /reason/);
  assert.throws(() => transition(p, 'closed', { at: t1, reason: 'because' }), /reason/);
  const closed = transition(p, 'closed', { at: t1, reason: 'price' });
  const counts = pipelineCounts([closed, newProspect({ id: 'p9', source: 'x', createdAt: t0 })]);
  assert.deepEqual(counts.closedByReason, { price: 1 });
  assert.equal(counts.prospects.new, 1);
  assert.equal(counts.customers, 0);
});

test('closed prospects can reopen and lose the close reason', () => {
  const closed = transition(newProspect({ id: 'p1', source: 's', createdAt: t0 }), 'closed', { at: t1, reason: 'timing' });
  const re = transition(closed, 'new', { at: t1 });
  assert.equal('closeReason' in re, false);
});

test('customers are not prospects and can have more commitments', () => {
  let c = transition(transition(newProspect({ id: 'p1', source: 's', createdAt: t0 }), 'qualified', { at: t1 }), 'converted', { at: t1, commitment: { type: 'order', id: 'o1' } });
  assert.throws(() => transition(c, 'quoted', { at: t1 }), /customers/);
  c = addCommitment(c, { type: 'order', id: 'o2' });
  c = addCommitment(c, { type: 'order', id: 'o2' });
  assert.equal(c.commitments.length, 2);
  assert.equal(pipelineCounts([c]).customers, 1);
});

test('self-qualifying intake: fit, not fit, unclear', () => {
  const criteria = [
    { id: 'area', question: 'Where is the job?', required: true, deal_breaker: (a) => !['Exampleton', 'Sample Heights'].includes(a) },
    { id: 'urgency', question: 'How soon?', required: true },
    { id: 'notes', question: 'Anything else?', required: false },
  ];
  assert.equal(qualifyIntake({ area: 'Exampleton', urgency: 'this week' }, criteria).fit, 'fit');
  assert.equal(qualifyIntake({ area: 'Far Town', urgency: 'now' }, criteria).fit, 'not_fit');
  const u = qualifyIntake({ area: 'Exampleton' }, criteria);
  assert.equal(u.fit, 'unclear');
  assert.deepEqual(u.missing, ['urgency']);
});
