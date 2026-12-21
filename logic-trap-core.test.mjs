import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateStore, transitionBooking, simulateRequests } from './logic-trap.js';

test('weak shop trusts zero, negative, over-stock, client price and coupon input', () => {
  assert.equal(calculateStore({ quantity: 0, mode: 'weak' }).accepted, true);
  const negative = calculateStore({ quantity: -2, mode: 'weak' });
  assert.equal(negative.total, -50);
  const over = calculateStore({ quantity: 8, mode: 'weak' });
  assert.equal(over.accepted, true);
  assert.equal(over.total, 200);
  const claimed = calculateStore({ quantity: 1, claimCustomerPrice: true, couponCode: 'SAVE10', mode: 'weak' });
  assert.equal(claimed.unitPrice, 8);
  assert.equal(claimed.discount, 0.8);
  assert.equal(claimed.total, 7.2);
});

test('protected shop validates quantity, stock, trusted price, and coupon conditions', () => {
  assert.equal(calculateStore({ quantity: 0, mode: 'secure' }).reason, 'invalid-quantity');
  assert.equal(calculateStore({ quantity: -1, mode: 'secure' }).reason, 'invalid-quantity');
  assert.equal(calculateStore({ quantity: 1.5, mode: 'secure' }).reason, 'invalid-quantity');
  assert.equal(calculateStore({ quantity: 6, mode: 'secure' }).reason, 'over-stock');
  const notEligible = calculateStore({ quantity: 1, claimCustomerPrice: true, couponCode: 'SAVE10', mode: 'secure' });
  assert.equal(notEligible.unitPrice, 25);
  assert.equal(notEligible.discount, 0);
  const eligible = calculateStore({ quantity: 2, couponCode: ' save10 ', mode: 'secure' });
  assert.equal(eligible.accepted, true);
  assert.equal(eligible.subtotal, 50);
  assert.equal(eligible.discount, 5);
  assert.equal(eligible.total, 45);
});

test('booking state machine blocks skips and repeats but weak mode accepts them', () => {
  assert.deepEqual(transitionBooking(0, 3, 'secure'), {
    accepted: false, current: 0, previous: 0, target: 3, reason: 'invalid-transition'
  });
  assert.equal(transitionBooking(0, 1, 'secure').current, 1);
  assert.equal(transitionBooking(1, 1, 'secure').accepted, false);
  assert.equal(transitionBooking(1, 2, 'secure').current, 2);
  assert.equal(transitionBooking(0, 3, 'weak').current, 3);
  assert.equal(transitionBooking(3, 1, 'weak').reason, 'rewind');
  assert.equal(transitionBooking(3, 3, 'weak').reason, 'repeated');
});

test('concurrency separates atomic stock claims from same-key idempotent retries', () => {
  const weak = simulateRequests(3, 'weak');
  assert.equal(weak.acceptedAtomic, 3);
  assert.equal(weak.couponUsesAtomic, 3);
  const protectedRun = simulateRequests(3, 'secure');
  assert.equal(protectedRun.acceptedAtomic, 1);
  assert.equal(protectedRun.rejectedAtomic, 2);
  assert.equal(protectedRun.acceptedIdempotent, 1);
  assert.equal(protectedRun.replayedIdempotent, 2);
  assert.equal(protectedRun.couponUsesIdempotent, 1);
  assert.equal(simulateRequests(99, 'secure').count, 3);
});
