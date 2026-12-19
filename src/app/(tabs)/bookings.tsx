import { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, Card, Button, Money } from '../../components/ui';
import { useStore } from '../../lib/store';
import { formatDate, cancelBooking, canCancel } from '../../lib/domain';
import { colors } from '../../lib/theme';

export default function Bookings() {
  const router = useRouter();
  const { bookings, saveBookings } = useStore();
  const [cancelId, setCancelId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 15000);
    return () => clearInterval(timer);
  }, []);
  const cancel = async (id: string) => {
    const timestamp = Date.now();
    const target = bookings.find((b) => b.id === id);
    if (!target || !canCancel(target, timestamp)) {
      setNow(timestamp);
      setCancelId(null);
      return;
    }
    const next = bookings.map((b) => (b.id === id ? cancelBooking(b, timestamp) : b));
    if (!(await saveBookings(next))) {
      setError('Cancellation failed. Your reservation is unchanged. Try again.');
      return;
    }
    setError('');
    setCancelId(null);
  };
  return (
    <Screen title="My Bookings" subtitle="Your reservations and pre-orders.">
      {!bookings.length ? (
        <Card>
          <View style={s.empty}>
            <Text style={s.emptyIcon}>◇</Text>
            <Text style={s.heading}>No bookings yet</Text>
            <Text style={s.body}>Reserve a table and your booking will appear here.</Text>
          </View>
          <Button label="Book a table" onPress={() => router.push('/book-table')} />
        </Card>
      ) : (
        bookings.map((booking) => {
          const cancelled = booking.status === 'cancelled';
          const past = !cancelled && booking.status === 'confirmed' && !canCancel(booking, now);
          return (
            <Card key={booking.id}>
              <View style={s.row}>
                <Text style={s.id}>{booking.id}</Text>
                <Text style={[s.status, cancelled && s.cancelled]}>
                  {cancelled
                    ? 'Cancelled'
                    : booking.status === 'confirmed'
                      ? 'Confirmed'
                      : 'Requested'}
                </Text>
              </View>
              <Text style={s.heading}>{formatDate(booking.date)}</Text>
              <Text style={s.body}>
                {booking.time} · Table {booking.table.number} · {booking.guests}{' '}
                {booking.guests === 1 ? 'guest' : 'guests'}
              </Text>
              <Text style={s.muted}>{booking.customer.name}</Text>
              <View style={s.line} />
              {booking.preOrder ? (
                booking.preOrder.items.map((item) => (
                  <View style={s.row} key={item.menuItem.id}>
                    <Text style={[s.body, { flex: 1 }]}>
                      {item.menuItem.name} × {item.quantity}
                    </Text>
                    <Text style={s.muted}>{item.subtotal.toLocaleString('en-US')} UZS</Text>
                  </View>
                ))
              ) : (
                <Text style={s.body}>Table only</Text>
              )}
              <View style={s.total}>
                <Text style={s.heading}>Total</Text>
                <Money amount={booking.preOrder?.total || 0} />
              </View>
              {past && <Text style={s.muted}>This reservation time has passed.</Text>}
              {cancelId === booking.id && !!error && (
                <Text accessibilityRole="alert" style={{ color: colors.danger }}>
                  {error}
                </Text>
              )}
              {cancelled ? (
                <Text style={s.muted}>This table has been released.</Text>
              ) : (
                canCancel(booking, now) &&
                (cancelId === booking.id ? (
                  <View style={{ gap: 10 }}>
                    <Text accessibilityLiveRegion="polite" style={s.body}>
                      {booking.preOrder
                        ? 'Cancel this reservation and its food order?'
                        : 'Cancel this table reservation?'}
                    </Text>
                    <Button label="Yes, cancel booking" danger onPress={() => cancel(booking.id)} />
                    <Button label="Keep booking" secondary onPress={() => setCancelId(null)} />
                  </View>
                ) : (
                  <Button
                    label="Cancel booking"
                    secondary
                    danger
                    onPress={() => {
                      setError('');
                      setCancelId(booking.id);
                    }}
                  />
                ))
              )}
            </Card>
          );
        })
      )}
    </Screen>
  );
}
const s = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  id: { fontSize: 12, flex: 1, color: colors.muted, fontWeight: '600' },
  status: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.green,
    backgroundColor: colors.soft,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  cancelled: { color: colors.danger, backgroundColor: '#F9ECE8' },
  heading: { color: colors.green, fontSize: 21, fontWeight: '700' },
  body: { color: colors.text, fontSize: 17, lineHeight: 24 },
  muted: { color: colors.muted, fontSize: 15, lineHeight: 21 },
  line: { height: 1, backgroundColor: colors.border },
  total: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  empty: { alignItems: 'center', gap: 12, paddingVertical: 20 },
  emptyIcon: { fontSize: 44, color: colors.gold },
});
