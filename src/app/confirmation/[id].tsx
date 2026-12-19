import { Text, View, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, Card, Button, Money } from '../../components/ui';
import { useStore } from '../../lib/store';
import { formatDate, displayKitchenTime } from '../../lib/domain';
import { colors } from '../../lib/theme';

export default function Confirmation() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { bookings } = useStore();
  const booking = bookings.find((b) => b.id === id);
  const history = () => router.replace('/bookings');
  if (!booking)
    return (
      <Screen title="Booking not found">
        <Button label="View my bookings" onPress={history} />
      </Screen>
    );
  const cancelled = booking.status === 'cancelled';
  const ticket = booking.ticket;
  const order = booking.preOrder;
  return (
    <Screen>
      <View style={s.hero}>
        <Text style={s.brand}>Silk Road Kitchen</Text>
        <View style={[s.check, cancelled && { backgroundColor: '#F9ECE8' }]}>
          <Text style={[s.checkText, cancelled && { color: colors.danger }]}>
            {cancelled ? '×' : '✓'}
          </Text>
        </View>
        <Text accessibilityRole="header" style={s.title}>
          {cancelled
            ? 'Booking cancelled'
            : booking.status === 'requested'
              ? 'Booking requested'
              : 'Booking confirmed'}
        </Text>
        <Text selectable style={s.number}>
          {booking.id}
        </Text>
      </View>
      <Card>
        <Text style={s.heading}>{formatDate(booking.date)}</Text>
        <Text style={s.body}>
          {booking.time} · Table {booking.table.number} · {booking.guests}{' '}
          {booking.guests === 1 ? 'guest' : 'guests'}
        </Text>
        <Text style={s.body}>{booking.customer.name}</Text>
        <View style={s.line} />
        {order ? (
          order.items.map((i) => (
            <View key={i.menuItem.id} style={s.row}>
              <Text style={[s.body, { flex: 1 }]}>
                {i.menuItem.name} × {i.quantity}
              </Text>
              <Text style={s.amount}>{i.subtotal.toLocaleString('en-US')} UZS</Text>
            </View>
          ))
        ) : (
          <Text style={s.body}>Table only</Text>
        )}
        <View style={[s.row, s.total]}>
          <Text style={s.heading}>Total</Text>
          <Money amount={order?.total || 0} />
        </View>
        {ticket && !cancelled && (
          <View style={s.kitchen}>
            <Text style={s.kitchenTitle}>Kitchen start: {displayKitchenTime(ticket.start)}</Text>
            <Text style={s.note}>Simulated kitchen · Order accepted</Text>
          </View>
        )}
      </Card>
      <Button label="View my bookings" onPress={history} />
      <Button label="Return to Home" secondary onPress={() => router.replace('/')} />
    </Screen>
  );
}
const s = StyleSheet.create({
  hero: { alignItems: 'center', gap: 10, paddingTop: 16, paddingBottom: 8 },
  brand: { fontSize: 19, color: colors.green, fontWeight: '700', marginBottom: 4 },
  check: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: colors.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: { fontSize: 40, fontWeight: '700', color: colors.green },
  title: {
    fontSize: 30,
    color: colors.green,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: -0.6,
  },
  number: { fontSize: 16, fontWeight: '600', color: '#85602A', letterSpacing: 1 },
  heading: { fontSize: 21, fontWeight: '700', color: colors.green },
  body: { fontSize: 17, lineHeight: 24, color: colors.text },
  amount: { fontSize: 16, color: colors.text },
  line: { height: 1, backgroundColor: colors.border },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  total: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 12, flexWrap: 'wrap' },
  kitchen: { padding: 13, backgroundColor: colors.soft, borderRadius: 12, gap: 4 },
  kitchenTitle: { fontSize: 17, fontWeight: '700', color: colors.green },
  note: { fontSize: 14, lineHeight: 21, color: colors.text },
});
