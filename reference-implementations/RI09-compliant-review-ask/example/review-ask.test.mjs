import test from 'node:test';
import assert from 'node:assert/strict';
import { validateAskMessage, buildAsk, canAsk, planAsks } from './review-ask.mjs';

const now = new Date('2026-06-20T12:00:00Z');
const done = (id, daysAgo, extra = {}) => ({ id, type: 'order', status: 'completed', completedAt: new Date(now.getTime() - daysAgo * 86_400_000), ...extra });

test('built ask is link only and valid', () => {
  const t = buildAsk({ firstName: 'Sam', businessName: 'Kestrel Apparel', reviewUrl: 'https://reviews.example.com/kestrel' });
  assert.deepEqual(validateAskMessage(t), []);
  assert.match(t, /https:\/\/reviews\.example\.com\/kestrel/);
});

test('incentives, gating, scripts and star mentions are rejected', () => {
  const link = ' https://reviews.example.com/x';
  assert.ok(validateAskMessage('Leave a review for 10% off your next order.' + link).includes('mentions an incentive'));
  assert.ok(validateAskMessage('Enter to win a gift card' + link).includes('mentions an incentive'));
  assert.ok(validateAskMessage('If you are happy, review us.' + link).includes('filters by satisfaction'));
  assert.ok(validateAskMessage('Please mention that shipping was fast.' + link).includes('suggests what to write'));
  assert.ok(validateAskMessage('We would love 5 stars.' + link).includes('mentions a star rating'));
});

test('exactly one link is required', () => {
  assert.match(validateAskMessage('No link here').join(), /exactly one/);
  assert.match(validateAskMessage('a https://a.example.com b https://b.example.com').join(), /exactly one/);
});

test('buildAsk throws if the business name smuggles in an incentive', () => {
  assert.throws(() => buildAsk({ businessName: 'Free Tee Shop', reviewUrl: 'https://r.example.com/x' }), /incentive/);
});

test('one ask per order or job', () => {
  const item = done('o1', 5);
  assert.equal(canAsk(item, { asks: [], now }).ok, true);
  assert.equal(canAsk(item, { asks: [{ itemId: 'o1' }], now }).reason, 'already_asked');
});

test('timing, completion, open issues and opt-out gate the ask', () => {
  assert.equal(canAsk(done('a', 1), { asks: [], now }).reason, 'too_soon');
  assert.equal(canAsk(done('b', 40), { asks: [], now }).reason, 'too_late');
  assert.equal(canAsk({ id: 'c', type: 'job', status: 'scheduled' }, { asks: [], now }).reason, 'not_completed');
  assert.equal(canAsk(done('d', 5, { openIssue: true }), { asks: [], now }).reason, 'open_issue_resolve_first');
  assert.equal(canAsk(done('e', 5, { optedOut: true }), { asks: [], now }).reason, 'opted_out');
});

test('planAsks includes every eligible item regardless of sentiment fields', () => {
  const items = [done('a', 5, { rating: 1 }), done('b', 5, { rating: 5 }), done('c', 1)];
  assert.deepEqual(planAsks(items, { asks: [], now }).map((a) => a.itemId), ['a', 'b']);
});
