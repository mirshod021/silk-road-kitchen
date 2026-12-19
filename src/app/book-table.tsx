import { useState } from 'react';
import { Text, View, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, Button, Card, Field, Label } from '../components/ui';
import { Quantity } from '../components/quantity';
import {
  upcomingFriday,
  dateAtTashkent,
  findFreeTable,
  suggestSlot,
  tableIsAvailable,
  validSlot,
  demoReservations,
  formatDate,
  type Table,
} from '../lib/domain';
import { useStore } from '../lib/store';
import { colors } from '../lib/theme';
export default function BookTable() {
  const router = useRouter();
  const { selected, setSelected, bookings } = useStore();
  const [date, setDate] = useState(selected?.date || upcomingFriday());
  const [time, setTime] = useState(selected?.time || '19:00');
  const [guests, setGuests] = useState(selected?.guests || 4);
  const [table, setTable] = useState<Table>();
  const [message, setMessage] = useState('');
  const [alternative, setAlternative] = useState<{ date: string; time: string }>();
  const reset = () => {
    setTable(undefined);
    setMessage('');
    setAlternative(undefined);
  };

  function check(d = date, t = time, g = guests) {
    reset();
    const reservations = [...demoReservations(), ...bookings];
    const invalid = validSlot(d, t, g);
    if (invalid) {
      setMessage(invalid);
      return;
    }
    const found = findFreeTable(d, t, g, reservations);
    if (found) setTable(found);
    else {
      setMessage('No suitable table is free at this time.');
      setAlternative(suggestSlot(d, t, g, reservations));
    }
  }
  function proceed() {
    if (!table) return;
    const choice = { date, time, guests, table };
    if (!tableIsAvailable(choice, [...demoReservations(), ...bookings])) {
      check();
      return;
    }
    setSelected(choice);
    router.push('/pre-order');
  }
  return (
    <Screen back title="Book a table" subtitle="Choose a date and time in Tashkent.">
      <Card>
        <Field
          label="Date (YYYY-MM-DD)"
          value={date}
          onChangeText={(v) => {
            setDate(v);
            reset();
          }}
          autoCapitalize="none"
        />
        <View style={s.shortcuts}>
          {[
            ['Today', dateAtTashkent()],
            ['Next Friday', upcomingFriday()],
          ].map(([label, value]) => (
            <Pressable
              key={label}
              accessibilityRole="button"
              accessibilityLabel={label}
              style={s.chip}
              onPress={() => {
                setDate(value);
                reset();
              }}
            >
              <Text style={s.chipText}>{label}</Text>
            </Pressable>
          ))}
        </View>
        <Field
          label="Time (HH:MM)"
          value={time}
          onChangeText={(v) => {
            setTime(v);
            reset();
          }}
          autoCapitalize="none"
        />
        <Text style={s.help}>
          11:00–21:30 in 30-minute steps. Each reservation lasts 90 minutes.
        </Text>
        <View style={s.row}>
          <Label>Guests</Label>
          <Quantity
            value={guests}
            min={1}
            max={8}
            name="Guests"
            onChange={(v) => {
              setGuests(v);
              reset();
            }}
          />
        </View>
      </Card>
      <Button label="Check availability" onPress={() => check()} />
      {!!message && (
        <Card>
          <Text accessibilityLiveRegion="polite" style={s.error}>
            {message}
          </Text>
          {alternative && (
            <>
              <Text style={s.help}>
                Try {formatDate(alternative.date)} at {alternative.time}.
              </Text>
              <Button
                secondary
                label={'Use ' + alternative.time + ' instead'}
                onPress={() => {
                  setDate(alternative.date);
                  setTime(alternative.time);
                  check(alternative.date, alternative.time, guests);
                }}
              />
            </>
          )}
        </Card>
      )}
      {table && (
        <Card>
          <Text accessibilityLiveRegion="polite" style={s.found}>
            Table {table.number} is available
          </Text>
          <Text style={s.help}>
            {formatDate(date)} · {time} · {guests} guests
          </Text>
          <Button label="Continue to pre-order" onPress={proceed} />
        </Card>
      )}
    </Screen>
  );
}
const s = StyleSheet.create({
  shortcuts: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 6 },
  chip: {
    backgroundColor: colors.soft,
    minHeight: 56,
    justifyContent: 'center',
    borderRadius: 10,
    padding: 12,
  },
  chipText: { color: colors.green, fontSize: 16, fontWeight: '600' },
  help: { fontSize: 15, lineHeight: 22, color: colors.muted },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  error: { fontSize: 17, fontWeight: '700', color: colors.danger },
  found: { fontSize: 20, fontWeight: '700', color: colors.green },
});
