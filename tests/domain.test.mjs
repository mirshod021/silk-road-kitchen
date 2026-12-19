import test from 'node:test';
import assert from 'node:assert/strict';
import {
  tables,
  slotTime,
  validSlot,
  findFreeTable,
  suggestSlot,
  demoReservations,
  upcomingFriday,
} from '../src/lib/domain.ts';
const now = slotTime('2026-12-16', '10:00');
const friday = upcomingFriday(now);
test('Friday at 19:00 seats four at Table 4', () => {
  assert.equal(friday, '2026-12-18');
  assert.equal(findFreeTable(friday, '19:00', 4, demoReservations(now), now)?.number, 4);
});
test('all tables occupied at 12:00 and alternative at 13:30', () => {
  const busy = demoReservations(now);
  assert.equal(findFreeTable(friday, '12:00', 4, busy, now), undefined);
  assert.deepEqual(suggestSlot(friday, '12:00', 4, busy, now), { date: friday, time: '13:30' });
});
test('overlap and cancellation', () => {
  const t = tables.find((x) => x.number === 4);
  const b = { date: friday, time: '19:00', table: t, status: 'confirmed' };
  assert.equal(findFreeTable(friday, '19:30', 4, [b], now)?.number, 5);
  assert.equal(findFreeTable(friday, '19:30', 4, [{ ...b, status: 'cancelled' }], now)?.number, 4);
});
test('capacity and validation', () => {
  assert.equal(findFreeTable(friday, '19:00', 8, [], now)?.seats, 8);
  assert.ok(validSlot(friday, '19:15', 4, now));
  assert.ok(validSlot('2026-02-30', '19:00', 4, now));
  assert.ok(validSlot('2026-12-15', '19:00', 4, now));
  assert.ok(validSlot(friday, '22:00', 4, now));
  assert.ok(validSlot(friday, '19:00', 9, now));
});

import {
  orderItems,
  orderTotal,
  createBooking,
  kitchenTicket,
  displayKitchenTime,
  canPreOrder,
} from '../src/lib/domain.ts';
import { menu } from '../src/lib/menu.ts';
const selected = {
  date: friday,
  time: '19:00',
  guests: 4,
  table: tables.find((t) => t.number === 4),
};
const customer = { name: 'Demo Guest', phone: '+998 90 123 45 67' };
const items = orderItems({ plov: 1, salad: 2 }, menu);
test('cart, kitchen timing and confirmation', () => {
  assert.equal(orderTotal(items), 75000);
  const result = createBooking(selected, customer, items, [], 'SRK-TEST', now);
  assert.equal(result.booking?.status, 'confirmed');
  assert.equal(displayKitchenTime(result.booking.preOrder.kitchenStart), '18:00');
  assert.deepEqual(kitchenTicket(result.booking.preOrder).items, [
    { name: 'Plov', quantity: 1 },
    { name: 'Achichuk salad', quantity: 2 },
  ]);
});
test('late food, invalid customer, double booking and table only', () => {
  const late = slotTime(friday, '18:00');
  assert.equal(canPreOrder(selected, late), false);
  assert.ok(createBooking(selected, customer, items, [], 'SRK-1', late).error);
  assert.ok(createBooking(selected, { name: '', phone: 'x' }, items, [], 'SRK-2', now).error);
  assert.ok(
    createBooking(selected, customer, items, [{ ...selected, status: 'confirmed' }], 'SRK-3', now)
      .error,
  );
  assert.equal(
    createBooking(selected, customer, [], [], 'SRK-4', late).booking?.preOrder,
    undefined,
  );
  assert.equal(canPreOrder(selected, slotTime(friday, '17:00')), true);
});

import { dateAtTashkent, isFree, tableIsAvailable } from '../src/lib/domain.ts';
test('the demo date stays a Friday with at least two hours of lead time', () => {
  assert.equal(upcomingFriday(slotTime(friday, '17:00')), friday);
  assert.equal(upcomingFriday(slotTime(friday, '17:00') + 1), '2026-12-25');
  assert.equal(dateAtTashkent(Date.parse('2026-12-17T19:00:00Z')), friday);
});
test('opening, last sitting, strictly future and half-hour starts', () => {
  assert.equal(validSlot(friday, '11:00', 1, now), null);
  assert.equal(validSlot(friday, '21:30', 8, now), null);
  for (const time of ['10:30', '19:01', '19:60', '22:00', '24:00'])
    assert.ok(validSlot(friday, time, 1, now));
  assert.ok(validSlot(friday, '19:00', 1, slotTime(friday, '19:00')));
  for (const g of [0, 1.5, 9]) assert.ok(validSlot(friday, '19:00', g, now));
});
test('the same table is free exactly at either 90-minute boundary', () => {
  const active = [{ ...selected, status: 'confirmed' }];
  for (const time of ['17:30', '20:30'])
    assert.equal(isFree(selected.table, friday, time, active), true);
  for (const time of ['18:00', '18:30', '19:00', '19:30', '20:00'])
    assert.equal(isFree(selected.table, friday, time, active), false);
  assert.equal(tableIsAvailable({ ...selected, guests: 5 }, [], now), false);
});
test('if the last sitting is full, offer the next opening and recheck it', () => {
  const full = tables.map((table) => ({ ...selected, table, time: '21:30', status: 'confirmed' }));
  const suggestion = suggestSlot(friday, '21:30', 4, full, now);
  assert.deepEqual(suggestion, { date: '2026-12-19', time: '11:00' });
  assert.equal(findFreeTable(suggestion.date, suggestion.time, 4, full, now)?.number, 4);
});

import { confirmBooking, validateCustomer } from '../src/lib/domain.ts';
test('a request becomes confirmed with a stored ticket, with no second dispatch on repeat', () => {
  const result = createBooking(selected, customer, items, [], 'SRK-25', now).booking;
  assert.equal(result.status, 'confirmed');
  assert.equal(displayKitchenTime(result.ticket.start), '18:00');
  assert.deepEqual(result.ticket.items, [
    { name: 'Plov', quantity: 1 },
    { name: 'Achichuk salad', quantity: 2 },
  ]);
  assert.equal(confirmBooking(result), result);
  assert.equal(createBooking(selected, customer, [], [], 'SRK-26', now).booking.ticket, undefined);
});
test('exactly 120 minutes is allowed, but one millisecond later only a table is available', () => {
  const edge = slotTime(friday, '17:00');
  assert.equal(
    createBooking(selected, customer, items, [], 'SRK-A', edge).booking.preOrder.total,
    75000,
  );
  assert.ok(createBooking(selected, customer, items, [], 'SRK-B', edge + 1).error);
  assert.equal(
    createBooking(selected, customer, [], [], 'SRK-C', edge + 1).booking.status,
    'confirmed',
  );
});
test('a phone needs 9 to 15 digits and a valid name', () => {
  assert.equal(validateCustomer(customer), null);
  for (const phone of ['12345678', '1234567891234567', '+998 90 X23 4567', ''])
    assert.ok(validateCustomer({ ...customer, phone }));
  assert.ok(validateCustomer({ ...customer, name: '  ' }));
});
test('incorrect subtotals and non-positive or fractional quantities cannot reach the kitchen', () => {
  for (const change of [{ quantity: 0 }, { quantity: 0.5 }, { quantity: -1 }, { subtotal: 1 }]) {
    assert.ok(
      createBooking(selected, customer, [{ ...items[0], ...change }], [], 'SRK-ITEM', now).error,
    );
  }
});

import { canCancel, cancelBooking, readBookings } from '../src/lib/domain.ts';
test('cancelling a future booking cancels its ticket, keeps history and frees the table', () => {
  const active = createBooking(selected, customer, items, [], 'SRK-BOOKED', now).booking;
  const saved = readBookings(JSON.stringify([active]))[0];
  assert.equal(canCancel(saved, now), true);
  assert.equal(tableIsAvailable(selected, [saved], now), false);
  const cancelled = cancelBooking(saved, now);
  const restored = readBookings(JSON.stringify([cancelled]))[0];
  assert.equal(restored.status, 'cancelled');
  assert.equal(restored.ticket.status, 'cancelled');
  assert.equal(restored.preOrder.total, 75000);
  assert.equal(canCancel(restored, now), false);
  assert.equal(tableIsAvailable(selected, [restored], now), true);
  assert.equal(cancelBooking(restored, now), restored);
  assert.equal(confirmBooking(restored), restored);
});
test('cancellation is unavailable from the start of the reservation', () => {
  const b = createBooking(selected, customer, [], [], 'SRK-ELAPSED', now).booking;
  const start = slotTime(friday, '19:00');
  assert.equal(canCancel(b, start - 1), true);
  assert.equal(canCancel(b, start), false);
  assert.equal(cancelBooking(b, start + 1), b);
});
test('older bookings get their ticket back, damaged history is never silently discarded', () => {
  const old = createBooking(selected, customer, items, [], 'SRK-LEGACY', now).booking;
  delete old.ticket;
  assert.deepEqual(readBookings(null), []);
  assert.equal(readBookings(JSON.stringify([old]))[0].ticket.items[1].quantity, 2);
  for (const raw of ['not JSON', '{}', '[null]', '[{}]']) assert.throws(() => readBookings(raw));
});
