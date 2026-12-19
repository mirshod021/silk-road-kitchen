import type { MenuItem } from './menu';
export type Customer = { name: string; phone: string };
export type Table = { number: number; seats: number };
export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';
export type Slot = { date: string; time: string; guests: number; table: Table };
export type OrderItem = { menuItem: MenuItem; quantity: number; subtotal: number };
export type PreOrder = { items: OrderItem[]; total: number; kitchenStart: string };
export type Booking = Slot & {
  id: string;
  customer: Customer;
  status: BookingStatus;
  preOrder?: PreOrder;
  ticket?: KitchenTicket;
};
export type Occupancy = Pick<Booking, 'date' | 'time' | 'table' | 'status'>;
export const tables: Table[] = [
  { number: 1, seats: 2 },
  { number: 2, seats: 2 },
  { number: 3, seats: 6 },
  { number: 4, seats: 4 },
  { number: 5, seats: 4 },
  { number: 6, seats: 8 },
];
export const reservationMinutes = 90;
const minute = 60_000;
const tzOffset = 5 * 60 * minute; // Tashkent UTC+05:00; no DST.
export function dateAtTashkent(now = Date.now()) {
  return new Date(now + tzOffset).toISOString().slice(0, 10);
}
export function slotTime(date: string, time: string): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return NaN;
  const stamp = Date.parse(date + 'T' + time + ':00+05:00');
  if (!Number.isFinite(stamp)) return NaN;
  const local = new Date(stamp + tzOffset).toISOString();
  return local.slice(0, 10) === date && local.slice(11, 16) === time ? stamp : NaN;
}
export function upcomingFriday(now = Date.now()): string {
  const d = new Date(dateAtTashkent(now) + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + ((5 - d.getUTCDay() + 7) % 7));
  if (slotTime(d.toISOString().slice(0, 10), '19:00') - now < 2 * 60 * minute)
    d.setUTCDate(d.getUTCDate() + 7);
  return d.toISOString().slice(0, 10);
}
export function validSlot(
  date: string,
  time: string,
  guests: number,
  now = Date.now(),
): string | null {
  const stamp = slotTime(date, time);
  if (!Number.isFinite(stamp)) return 'Enter a valid date and time (YYYY-MM-DD, HH:MM).';
  if (stamp <= now) return 'Choose a future reservation time.';
  if (!Number.isInteger(guests) || guests < 1 || guests > 8)
    return 'Choose between 1 and 8 guests.';
  const [h, m] = time.split(':').map(Number);
  if (h * 60 + m < 11 * 60 || h * 60 + m > 21 * 60 + 30 || m % 30 !== 0)
    return 'Choose a half-hour start between 11:00 and 21:30.';
  return null;
}
export function demoReservations(now = Date.now()): Occupancy[] {
  // A fully occupied lunch slot on the next Friday makes the alternative-time scenario reproducible.
  return tables.map((table) => ({
    table,
    date: upcomingFriday(now),
    time: '12:00',
    status: 'confirmed',
  }));
}
// Every sitting lasts 90 minutes. Endpoints can touch without overlapping.
export function isFree(table: Table, date: string, time: string, reservations: Occupancy[]) {
  const start = slotTime(date, time);
  if (!Number.isFinite(start)) return false;
  return !reservations.some((other) => {
    if (other.status === 'cancelled' || other.table.number !== table.number) return false;
    const otherStart = slotTime(other.date, other.time);
    return Math.abs(start - otherStart) < reservationMinutes * minute;
  });
}
export function findFreeTable(
  date: string,
  time: string,
  guests: number,
  reservations: Occupancy[],
  now = Date.now(),
): Table | undefined {
  if (validSlot(date, time, guests, now)) return undefined;
  return [...tables]
    .sort((a, b) => a.seats - b.seats || a.number - b.number)
    .find((table) => table.seats >= guests && isFree(table, date, time, reservations));
}
export function suggestSlot(
  date: string,
  time: string,
  guests: number,
  reservations: Occupancy[],
  now = Date.now(),
): { date: string; time: string } | undefined {
  const start = slotTime(date, time);
  if (!Number.isFinite(start)) return;
  // Search next half-hour starts, extending up to the following seven days.
  for (let i = 1; i <= 7 * 48; i++) {
    const local = new Date(start + i * 30 * minute + tzOffset).toISOString();
    const date = local.slice(0, 10),
      time = local.slice(11, 16);
    if (findFreeTable(date, time, guests, reservations, now)) return { date, time };
  }
}
export function formatDate(date: string) {
  const stamp = slotTime(date, '12:00');
  return Number.isFinite(stamp)
    ? new Date(stamp + tzOffset).toLocaleDateString('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : date;
}

export type Cart = Record<string, number>;
export type KitchenTicket = {
  status: 'accepted' | 'cancelled';
  items: { name: string; quantity: number }[];
  start: string;
};
export function orderItems(cart: Cart, menu: MenuItem[]): OrderItem[] {
  return menu
    .filter((item) => Number.isInteger(cart[item.id]) && cart[item.id] > 0)
    .map((menuItem) => ({
      menuItem,
      quantity: cart[menuItem.id],
      subtotal: menuItem.price * cart[menuItem.id],
    }));
}
export function orderTotal(items: OrderItem[]) {
  return items.reduce((sum, item) => sum + item.subtotal, 0);
}
export function canPreOrder(slot: Slot, now = Date.now()) {
  return slotTime(slot.date, slot.time) - now >= 2 * 60 * minute;
}
export function kitchenStart(slot: Slot, items: OrderItem[]) {
  return new Date(
    slotTime(slot.date, slot.time) -
      Math.max(0, ...items.map((item) => item.menuItem.prepTime)) * minute,
  ).toISOString();
}
export function kitchenTicket(order: PreOrder): KitchenTicket {
  return {
    status: 'accepted',
    items: order.items.map((i) => ({ name: i.menuItem.name, quantity: i.quantity })),
    start: order.kitchenStart,
  };
}
export function tableIsAvailable(slot: Slot, reservations: Occupancy[], now = Date.now()) {
  if (validSlot(slot.date, slot.time, slot.guests, now)) return false;
  if (!tables.some((t) => t.number === slot.table.number && t.seats >= slot.guests)) return false;
  return isFree(slot.table, slot.date, slot.time, reservations);
}
export function validateCustomer(customer: Customer) {
  if (customer.name.trim().length < 2) return 'Enter your name.';
  const phone = customer.phone.trim();
  if (
    !/^\+?[\d\s()-]+$/.test(phone) ||
    phone.replace(/\D/g, '').length < 9 ||
    phone.replace(/\D/g, '').length > 15
  )
    return 'Enter a valid phone number (9–15 digits).';
  return null;
}
export function createPreOrder(slot: Slot, items: OrderItem[]): PreOrder | undefined {
  if (items.length === 0) return undefined;
  return { items, total: orderTotal(items), kitchenStart: kitchenStart(slot, items) };
}

// Local kitchen adapter: record what was accepted at the time of confirmation.
export function confirmBooking(request: Booking): Booking {
  if (request.status !== 'requested') return request;
  return {
    ...request,
    status: 'confirmed',
    ticket: request.preOrder ? kitchenTicket(request.preOrder) : undefined,
  };
}

export function createBooking(
  slot: Slot,
  customer: Customer,
  items: OrderItem[],
  reservations: Occupancy[],
  id: string,
  now = Date.now(),
): { booking: Booking; error?: never } | { error: string; booking?: never } {
  const invalid = validateCustomer(customer);
  if (invalid) return { error: invalid };
  if (!tableIsAvailable(slot, reservations, now))
    return { error: 'This table is no longer available. Choose another slot.' };
  if (items.length && !canPreOrder(slot, now))
    return {
      error:
        'Food must be ordered at least 2 hours before arrival. Choose a later slot or book without dishes.',
    };
  if (
    items.some(
      (i) =>
        !Number.isSafeInteger(i.quantity) ||
        i.quantity < 1 ||
        i.quantity > 99 ||
        i.subtotal !== i.quantity * i.menuItem.price,
    )
  ) {
    return { error: 'Check the dish quantities and prices.' };
  }
  const request: Booking = {
    ...slot,
    id,
    customer: { name: customer.name.trim(), phone: customer.phone.trim() },
    status: 'requested',
    preOrder: createPreOrder(slot, items),
  };
  return { booking: confirmBooking(request) };
}
export function displayKitchenTime(iso: string) {
  return new Date(Date.parse(iso) + tzOffset).toISOString().slice(11, 16);
}

export function canCancel(booking: Booking, now = Date.now()) {
  return booking.status === 'confirmed' && slotTime(booking.date, booking.time) > now;
}

export function cancelBooking(booking: Booking, now = Date.now()): Booking {
  if (!canCancel(booking, now)) return booking;
  return {
    ...booking,
    status: 'cancelled',
    ticket: booking.ticket ? { ...booking.ticket, status: 'cancelled' } : undefined,
  };
}

// Older saved reservations contain the order, but predate the stored kitchen ticket.
export function readBookings(raw: string | null): Booking[] {
  if (raw === null) return [];
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) throw new Error('Invalid booking list');
  return parsed.map((b: Booking) => {
    if (
      !b?.id ||
      !b.customer?.name ||
      !b.customer.phone ||
      !b.table?.number ||
      !Number.isInteger(b.guests) ||
      !Number.isFinite(slotTime(b.date, b.time)) ||
      !['requested', 'confirmed', 'cancelled'].includes(b.status)
    )
      throw new Error('Invalid booking');
    const order = b.preOrder;
    if (!order) return b;
    if (
      !Array.isArray(order.items) ||
      order.items.length === 0 ||
      order.items.some(
        (i) =>
          !i?.menuItem?.id ||
          !i.menuItem.name ||
          !Number.isInteger(i.quantity) ||
          i.quantity < 1 ||
          i.subtotal !== i.menuItem.price * i.quantity,
      ) ||
      orderTotal(order.items) !== order.total ||
      !Number.isFinite(Date.parse(order.kitchenStart))
    )
      throw new Error('Invalid pre-order');
    if (b.status === 'confirmed' && !b.ticket) return { ...b, ticket: kitchenTicket(order) };
    return b;
  });
}
