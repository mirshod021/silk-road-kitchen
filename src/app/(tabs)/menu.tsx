import { useState } from 'react';
import { Text, View, Image, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, Money, Button } from '../../components/ui';
import { menu, type Category } from '../../lib/menu';
import { photos } from '../../lib/menu-photos';
import { useStore } from '../../lib/store';
import { colors } from '../../lib/theme';
type Filter = 'All' | Category;
const categories: Category[] = ['Mains', 'Salads', 'Drinks'];
const filters: Filter[] = ['All', ...categories];
export default function MenuScreen() {
  const router = useRouter();
  const { selected, cart } = useStore();
  const [filter, setFilter] = useState<Filter>('All');
  const shown = categories.filter((category) => filter === 'All' || category === filter);
  return (
    <Screen title="Menu" subtitle="Browse traditional Uzbek dishes and drinks.">
      <View style={s.filters}>
        {filters.map((f) => (
          <Pressable
            key={f}
            accessibilityRole="button"
            accessibilityLabel={f}
            accessibilityState={{ selected: f === filter }}
            onPress={() => setFilter(f)}
            style={[s.chip, f === filter && s.selected]}
          >
            <Text style={[s.chipText, f === filter && { color: colors.white }]}>{f}</Text>
          </Pressable>
        ))}
      </View>
      {selected && (
        <Button
          secondary
          label={'View pre-order (' + Object.values(cart).reduce((a, b) => a + b, 0) + ')'}
          onPress={() => router.dismissTo('/pre-order')}
        />
      )}
      {shown.map((category) => (
        <View key={category} style={{ gap: 8 }}>
          <Text style={s.section} accessibilityRole="header">
            {category}
          </Text>
          {menu
            .filter((item) => item.category === category)
            .map((item) => (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={'Open ' + item.name}
                key={item.id}
                onPress={() => router.push({ pathname: '/dish/[id]', params: { id: item.id } })}
                style={s.item}
              >
                <Image source={photos[item.id]} style={s.photo} resizeMode="cover" />
                <View style={s.text}>
                  <Text style={s.category}>{item.prepTime} min preparation</Text>
                  <Text style={s.name}>{item.name}</Text>
                  <Money amount={item.price} />
                </View>
                <Text style={s.arrow}>›</Text>
              </Pressable>
            ))}
        </View>
      ))}
    </Screen>
  );
}
const s = StyleSheet.create({
  section: { fontSize: 21, fontWeight: '700', color: colors.green, marginTop: 4 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 3 },
  chip: {
    paddingHorizontal: 12,
    minHeight: 56,
    minWidth: 56,
    alignItems: 'center',
    borderRadius: 24,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.paper,
  },
  selected: { backgroundColor: colors.green, borderColor: colors.green },
  chipText: { fontSize: 16, fontWeight: '600', color: colors.green },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 10,
  },
  photo: { width: '28%', height: 100, borderRadius: 12 },
  text: { flex: 1, gap: 6 },
  category: { fontSize: 13, color: colors.muted },
  name: { fontSize: 20, fontWeight: '700', color: colors.green },
  arrow: { fontSize: 29, color: colors.gold, paddingRight: 3 },
});
