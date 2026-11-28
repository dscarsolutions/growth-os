import test from 'node:test';
import assert from 'node:assert/strict';
import { decide, inQuietHours, newMessage, advance, describeState } from './caps.mjs';

const tz = 'America/New_York';
// 2026-03-10 is after the US clock change, so New York is UTC-4.
const noon = new Date('2026-03-10T16:00:00Z'); // 12:00 local
const lateNight = new Date('2026-03-10T03:00:00Z'); // 23:00 local the day before
const sent = (at, channel = 'sms') => ({ channel, at: new Date(at), state: 'sent' });

test('quiet hours use the recipient time zone and wrap midnight', () => {
  assert.equal(inQuietHours(noon, tz), false);
  assert.equal(inQuietHours(lateNight, tz), true);
});

test('07:00 local is still quiet, 08:00 is not', () => {
  assert.equal(inQuietHours(new Date('2026-03-10T11:00:00Z'), tz), true);
  assert.equal(inQuietHours(new Date('2026-03-10T12:00:00Z'), tz), false);
});

test('quiet hours block marketing and give the next allowed time', () => {
  const d = decide({ kind: 'marketing', channel: 'sms', now: lateNight, timeZone: tz, history: [] });
  assert.equal(d.allow, false);
  assert.equal(d.reason, 'quiet_hours');
  assert.ok(d.nextAllowedAt > lateNight);
  assert.equal(inQuietHours(d.nextAllowedAt, tz), false);
});

test('daily and weekly caps count only messages that were really sent', () => {
  const history = [{ channel: 'sms', at: new Date('2026-03-10T10:00:00Z'), state: 'drafted' }, { channel: 'sms', at: new Date('2026-03-10T10:00:00Z'), state: 'failed' }];
  assert.equal(decide({ kind: 'marketing', channel: 'sms', now: noon, timeZone: tz, history }).allow, true);
  const one = [sent('2026-03-10T10:00:00Z')];
  assert.equal(decide({ kind: 'marketing', channel: 'sms', now: noon, timeZone: tz, history: one }).reason, 'daily_cap');
  const week = [sent('2026-03-05T15:00:00Z'), sent('2026-03-07T15:00:00Z'), sent('2026-03-09T01:00:00Z')];
  assert.equal(decide({ kind: 'marketing', channel: 'sms', now: noon, timeZone: tz, history: week }).reason, 'weekly_cap');
});

test('caps are per channel', () => {
  const one = [sent('2026-03-10T10:00:00Z', 'email')];
  assert.equal(decide({ kind: 'marketing', channel: 'sms', now: noon, timeZone: tz, history: one }).allow, true);
});

test('opt-out blocks everything, unknown time zone fails closed, transactional skips caps', () => {
  assert.equal(decide({ kind: 'transactional', channel: 'sms', now: noon, timeZone: tz, history: [], optedOut: ['sms'] }).reason, 'opted_out');
  assert.equal(decide({ kind: 'marketing', channel: 'sms', now: noon, timeZone: undefined, history: [] }).reason, 'unknown_time_zone');
  const many = [sent('2026-03-10T10:00:00Z'), sent('2026-03-10T11:00:00Z')];
  assert.equal(decide({ kind: 'transactional', channel: 'sms', now: lateNight, timeZone: tz, history: many }).allow, true);
});

test('no fake sent state: sent needs a provider receipt and the path is enforced', () => {
  let m = newMessage({ id: 'm1', channel: 'sms', body: 'Your order shipped.' });
  assert.throws(() => advance(m, 'sent', { providerReceiptId: 'x' }), /illegal transition/);
  m = advance(m, 'handed_off');
  assert.match(describeState(m), /Not confirmed as sent/);
  assert.throws(() => advance(m, 'sent'), /receipt/);
  m = advance(m, 'sent', { providerReceiptId: 'prov_123' });
  assert.match(describeState(m), /prov_123/);
  m = advance(m, 'delivered');
  assert.equal(m.state, 'delivered');
  assert.throws(() => advance(m, 'failed', { reason: 'x' }), /illegal/);
});

test('failure needs a reason and can be retried through hand-off', () => {
  let m = advance(newMessage({ id: 'm2', channel: 'email', body: 'x' }), 'handed_off');
  assert.throws(() => advance(m, 'failed'), /reason/);
  m = advance(m, 'failed', { reason: 'provider rejected' });
  assert.match(describeState(m), /did not get/);
  assert.equal(advance(m, 'handed_off').state, 'handed_off');
});
