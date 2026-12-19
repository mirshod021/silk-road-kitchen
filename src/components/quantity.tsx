import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../lib/theme';
export function Quantity({
  value,
  onChange,
  name = 'Quantity',
  min = 1,
  max = 99,
}: {
  value: number;
  onChange: (value: number) => void;
  name?: string;
  min?: number;
  max?: number;
}) {
  const change = (delta: number) => onChange(Math.max(min, Math.min(max, value + delta)));
  return (
    <View style={s.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={'Decrease ' + name}
        accessibilityState={{ disabled: value <= min }}
        disabled={value <= min}
        style={[s.action, value <= min && { opacity: 0.35 }]}
        onPress={() => change(-1)}
      >
        <Text style={s.symbol}>−</Text>
      </Pressable>
      <Text accessibilityLabel={name + ' value'} style={s.value}>
        {value}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={'Increase ' + name}
        accessibilityState={{ disabled: value >= max }}
        disabled={value >= max}
        style={[s.action, value >= max && { opacity: 0.35 }]}
        onPress={() => change(1)}
      >
        <Text style={s.symbol}>+</Text>
      </Pressable>
    </View>
  );
}
const s = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.paper,
    overflow: 'hidden',
  },
  action: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center' },
  symbol: { fontSize: 26, color: colors.green, fontWeight: '600' },
  value: { minWidth: 36, textAlign: 'center', fontSize: 19, fontWeight: '700', color: colors.text },
});
